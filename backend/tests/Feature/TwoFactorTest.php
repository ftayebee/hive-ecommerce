<?php

use App\Models\User;
use Illuminate\Support\Facades\Route;
use PragmaRX\Google2FA\Google2FA;

beforeEach(function () {
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com', 'Referer' => 'https://admin.hiveecommerce.com/']);
    Route::middleware(['api', 'auth:sanctum', 'active', 'two-factor'])->get('/v1/_probe', fn () => ['ok' => true]);
});

function loginAs(mixed $test, User $user): void
{
    $test->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password'])->assertOk();
}

it('confirms setup with a valid TOTP code from Google2FA::getCurrentOtp', function () {
    $user = User::factory()->create();
    loginAs($this, $user);

    $secret = $this->postJson('/v1/me/two-factor')->assertOk()->json('secret');
    expect($user->fresh()->two_factor_secret)->toBe($secret);
    expect($user->fresh()->getRawOriginal('two_factor_secret'))->not->toBe($secret);

    $this->postJson('/v1/me/two-factor/confirm', ['code' => (new Google2FA)->getCurrentOtp($secret)])->assertOk();
    expect($user->fresh()->hasTwoFactorEnabled())->toBeTrue();
});

it('requires /v1/auth/two-factor after login before protected routes return 200', function () {
    $secret = (new Google2FA)->generateSecretKey();
    $user = User::factory()->create(['two_factor_secret' => $secret, 'two_factor_confirmed_at' => now()]);

    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']))
        ->assertOk()->assertJson(['twoFactorRequired' => true]);

    $this->getJson('/v1/auth/me')->assertOk();
    $this->getJson('/v1/_probe')->assertStatus(403)->assertJson(['message' => 'two_factor_required']);

    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)]))->assertOk();
    $this->getJson('/v1/_probe')->assertOk();
});

it('returns 422 for an invalid code', function () {
    $user = User::factory()->create(['two_factor_secret' => (new Google2FA)->generateSecretKey(), 'two_factor_confirmed_at' => now()]);
    loginAs($this, $user);

    $this->postJson('/v1/auth/two-factor', ['code' => '000000'])->assertStatus(422);
    $this->getJson('/v1/_probe')->assertStatus(403);
});

function nextOtp(string $secret): string
{
    $g = new Google2FA;

    return $g->oathTotp($secret, $g->getTimestamp() + 1);
}

function twoFactorUser(array $attrs = []): array
{
    $secret = (new Google2FA)->generateSecretKey();
    $user = User::factory()->create($attrs + ['two_factor_secret' => $secret, 'two_factor_confirmed_at' => now()]);

    return [$user, $secret];
}

it('refuses to disable 2FA from a session that has not passed 2FA, even with the password', function () {
    [$user, $secret] = twoFactorUser();
    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']))->assertOk();

    $this->deleteJson('/v1/me/two-factor', ['password' => 'password', 'code' => (new Google2FA)->getCurrentOtp($secret)])
        ->assertStatus(403)->assertJson(['message' => 'two_factor_required']);
    expect($user->fresh()->hasTwoFactorEnabled())->toBeTrue();
});

it('lets an editor who passed 2FA disable it with password and a valid code', function () {
    [$user, $secret] = twoFactorUser();
    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']))->assertOk();
    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)]))->assertOk();

    $this->deleteJson('/v1/me/two-factor', ['password' => 'password'])->assertStatus(422);
    $this->deleteJson('/v1/me/two-factor', ['password' => 'password', 'code' => '000000'])->assertStatus(422);
    expect($user->fresh()->hasTwoFactorEnabled())->toBeTrue();

    $this->deleteJson('/v1/me/two-factor', ['password' => 'password', 'code' => nextOtp($secret)])->assertOk();
    expect($user->fresh()->hasTwoFactorEnabled())->toBeFalse();
});

it('refuses an admin disabling 2FA with 422 even after passing 2FA', function () {
    [$admin, $secret] = twoFactorUser(['role' => 'admin']);
    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $admin->email, 'password' => 'password']))->assertOk();
    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)]))->assertOk();

    $this->deleteJson('/v1/me/two-factor', ['password' => 'password', 'code' => nextOtp($secret)])->assertStatus(422);
    expect($admin->fresh()->hasTwoFactorEnabled())->toBeTrue();
});

it('refuses a TOTP code that was already used (replay)', function () {
    [$user, $secret] = twoFactorUser();
    $code = (new Google2FA)->getCurrentOtp($secret);

    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']));
    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => $code]))->assertOk();
    $this->postJson('/v1/auth/two-factor', ['code' => $code])->assertStatus(422);
});

it('regenerates the session id when 2FA passes', function () {
    [$user, $secret] = twoFactorUser();
    $login = carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']));
    $before = $login->getCookie('laravel-session')->getValue();

    $after = carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)]))
        ->assertOk()->getCookie('laravel-session')->getValue();

    expect($after)->not->toBe($before);
    $this->getJson('/v1/_probe')->assertOk();
});

it('reports twoFactorPassed on /v1/auth/me: false while pending, true after the code', function () {
    $secret = (new Google2FA)->generateSecretKey();
    $user = User::factory()->create(['two_factor_secret' => $secret, 'two_factor_confirmed_at' => now()]);

    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']))->assertOk();
    $this->getJson('/v1/auth/me')->assertOk()->assertJson(['twoFactorEnabled' => true, 'twoFactorPassed' => false]);

    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)]))->assertOk();
    $this->getJson('/v1/auth/me')->assertOk()->assertJson(['twoFactorEnabled' => true, 'twoFactorPassed' => true]);
});

it('locks 2FA verification for 15 minutes after 5 wrong codes, even for a correct code', function () {
    $secret = (new Google2FA)->generateSecretKey();
    $user = User::factory()->create(['two_factor_secret' => $secret, 'two_factor_confirmed_at' => now()]);
    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']))->assertOk();

    for ($i = 0; $i < 5; $i++) {
        $this->postJson('/v1/auth/two-factor', ['code' => '000000'])->assertStatus(422);
    }

    $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)])
        ->assertStatus(429)->assertJson(['message' => 'Too many incorrect codes. Two-factor verification is locked for 15 minutes.']);
    $this->getJson('/v1/_probe')->assertStatus(403);

    $this->travel(16)->minutes();
    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)]))->assertOk();
});

it('a correct 2FA code resets the failure counter', function () {
    $g = new Google2FA;
    $secret = $g->generateSecretKey();
    $user = User::factory()->create(['two_factor_secret' => $secret, 'two_factor_confirmed_at' => now()]);
    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => $user->email, 'password' => 'password']))->assertOk();

    for ($i = 0; $i < 4; $i++) {
        $this->postJson('/v1/auth/two-factor', ['code' => '000000'])->assertStatus(422);
    }
    carryCookies($this, $this->postJson('/v1/auth/two-factor', ['code' => $g->getCurrentOtp($secret)]))->assertOk();

    // Without the reset the counter would already be at 5 after one more failure and lock.
    for ($i = 0; $i < 5; $i++) {
        $this->postJson('/v1/auth/two-factor', ['code' => '000000'])->assertStatus(422);
    }
    $this->travel(61)->seconds(); // past the route's throttle:10,1 window, still inside the lock
    $this->postJson('/v1/auth/two-factor', ['code' => '000000'])
        ->assertStatus(429)->assertJson(['message' => 'Too many incorrect codes. Two-factor verification is locked for 15 minutes.']);
});

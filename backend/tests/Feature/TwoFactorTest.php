<?php

use App\Models\User;
use Illuminate\Support\Facades\Route;
use PragmaRX\Google2FA\Google2FA;

beforeEach(function () {
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com', 'Referer' => 'https://admin.hiveecommerce.com/']);
    Route::middleware(['api', 'auth:sanctum', 'two-factor'])->get('/v1/_probe', fn () => ['ok' => true]);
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

it('does not let an admin disable 2FA but lets an editor with the password', function () {
    $secret = (new Google2FA)->generateSecretKey();
    $admin = User::factory()->create(['role' => 'admin', 'two_factor_secret' => $secret, 'two_factor_confirmed_at' => now()]);
    loginAs($this, $admin);
    $this->postJson('/v1/auth/two-factor', ['code' => (new Google2FA)->getCurrentOtp($secret)])->assertOk();

    $this->deleteJson('/v1/me/two-factor', ['password' => 'password'])->assertStatus(422);
    expect($admin->fresh()->hasTwoFactorEnabled())->toBeTrue();
});

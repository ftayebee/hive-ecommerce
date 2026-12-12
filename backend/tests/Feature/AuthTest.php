<?php

use App\Events\NewDeviceLogin;
use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Route;

beforeEach(function () {
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com', 'Referer' => 'https://admin.hiveecommerce.com/']);
    Route::middleware(['api', 'auth:sanctum', 'active', 'two-factor'])->get('/v1/_probe', fn () => ['ok' => true]);
});

it('logs in and returns twoFactorRequired=false for an editor without 2FA', function () {
    $user = User::factory()->create(['email' => 'ed@example.com']);

    $this->postJson('/v1/auth/login', ['email' => 'ed@example.com', 'password' => 'password'])
        ->assertOk()
        ->assertJson(['twoFactorRequired' => false, 'user' => ['email' => 'ed@example.com', 'role' => 'editor', 'twoFactorEnabled' => false]]);

    $this->getJson('/v1/auth/me')->assertOk()->assertJson(['id' => $user->id, 'role' => 'editor']);
    $this->getJson('/v1/_probe')->assertOk();
});

it('rejects wrong password with 422 and throttles the 6th attempt with 429', function () {
    User::factory()->create(['email' => 'ed@example.com']);

    foreach (range(1, 5) as $i) {
        $this->postJson('/v1/auth/login', ['email' => 'ed@example.com', 'password' => 'nope'])->assertStatus(422);
    }
    $this->postJson('/v1/auth/login', ['email' => 'ed@example.com', 'password' => 'nope'])->assertStatus(429);
});

it('rejects deactivated user', function () {
    User::factory()->create(['email' => 'gone@example.com', 'deactivated_at' => now()]);

    $this->postJson('/v1/auth/login', ['email' => 'gone@example.com', 'password' => 'password'])->assertStatus(422);
    $this->getJson('/v1/auth/me')->assertStatus(401);
});

it('admin without 2FA gets 403 two_factor_setup_required on protected routes but can reach /v1/me/two-factor', function () {
    User::factory()->create(['email' => 'boss@example.com', 'role' => 'admin']);
    $this->postJson('/v1/auth/login', ['email' => 'boss@example.com', 'password' => 'password'])->assertOk();

    $this->getJson('/v1/_probe')->assertStatus(403)->assertJson(['message' => 'two_factor_setup_required']);
    $this->postJson('/v1/me/two-factor')->assertOk()->assertJsonStructure(['secret', 'otpauthUrl', 'qrSvg']);
});

it('fires NewDeviceLogin on first login and not on second login with the same hive_device cookie', function () {
    Event::fake([NewDeviceLogin::class]);
    User::factory()->create(['email' => 'ed@example.com']);
    $creds = ['email' => 'ed@example.com', 'password' => 'password'];

    $first = $this->postJson('/v1/auth/login', $creds)->assertOk();
    Event::assertDispatchedTimes(NewDeviceLogin::class, 1);

    $device = $first->getCookie('hive_device')?->getValue();
    expect($device)->toHaveLength(40);

    $this->withCredentials()->withCookie('hive_device', $device)->postJson('/v1/auth/login', $creds)->assertOk();
    Event::assertDispatchedTimes(NewDeviceLogin::class, 1);
});

it('sends a reset link pointing at the admin app and resets the password', function () {
    Notification::fake();
    $user = User::factory()->create(['email' => 'ed@example.com']);

    $this->postJson('/v1/auth/forgot-password', ['email' => 'ed@example.com'])->assertOk();
    $this->postJson('/v1/auth/forgot-password', ['email' => 'nobody@example.com'])->assertOk();

    $token = null;
    Notification::assertSentTo($user, ResetPassword::class, function ($n) use (&$token) {
        $token = $n->token;

        return true;
    });
    $url = (fn () => $this->resetUrl($user))->call(new ResetPassword($token));
    expect($url)->toStartWith('https://admin.hiveecommerce.com/reset-password?token='.$token.'&email=')
        ->and($url)->toContain(urlencode('ed@example.com'));

    $this->postJson('/v1/auth/reset-password', [
        'token' => $token, 'email' => 'ed@example.com',
        'password' => 'a-new-long-password', 'password_confirmation' => 'a-new-long-password',
    ])->assertOk();

    $this->postJson('/v1/auth/login', ['email' => 'ed@example.com', 'password' => 'a-new-long-password'])->assertOk();
});

it('returns 401 account_deactivated on the next request after a user is deactivated mid-session', function () {
    $user = User::factory()->create(['email' => 'ed@example.com']);
    carryCookies($this, $this->postJson('/v1/auth/login', ['email' => 'ed@example.com', 'password' => 'password']))->assertOk();
    $this->getJson('/v1/auth/me')->assertOk();

    $token = $user->remember_token;
    $user->deactivate();
    $this->app['auth']->forgetGuards(); // the test app keeps the guard's user in memory between requests
    expect($user->fresh()->remember_token)->not->toBe($token);

    $this->getJson('/v1/auth/me')->assertStatus(401)->assertJson(['message' => 'account_deactivated']);
    $this->getJson('/v1/_probe')->assertStatus(401);
});

it('a password reset ends every session and revokes every API token of that user', function () {
    $user = User::factory()->create(['email' => 'ed@example.com']);
    $other = User::factory()->create();
    foreach ([['a', $user->id], ['b', $user->id], ['c', $other->id]] as [$id, $uid]) {
        DB::table('sessions')->insert(['id' => $id, 'user_id' => $uid, 'payload' => 'x', 'last_activity' => time()]);
    }
    $user->createToken('one');
    $other->createToken('two');
    $token = Password::createToken($user);

    $this->postJson('/v1/auth/reset-password', [
        'token' => $token, 'email' => 'ed@example.com',
        'password' => 'a-new-long-password', 'password_confirmation' => 'a-new-long-password',
    ])->assertOk();

    $db = DB::table('sessions');
    expect((clone $db)->where('user_id', $user->id)->count())->toBe(0)
        ->and((clone $db)->where('user_id', $other->id)->count())->toBe(1)
        ->and($user->tokens()->count())->toBe(0)
        ->and($other->tokens()->count())->toBe(1);
});

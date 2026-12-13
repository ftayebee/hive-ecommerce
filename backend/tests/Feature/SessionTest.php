<?php

use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

beforeEach(function () {
    $this->user = User::factory()->create(['role' => 'editor']);
    $this->other = User::factory()->create(['role' => 'editor']);
});

function sessionRow(string $id, int $userId, array $over = []): void
{
    DB::table('sessions')->insert(array_replace([
        'id' => $id, 'user_id' => $userId, 'ip_address' => '203.0.113.5', 'user_agent' => 'Mozilla/5.0 Test',
        'payload' => 'SECRET-PAYLOAD', 'last_activity' => time(),
    ], $over));
}

/** Real login so the session id is known; returns [id]. */
function loginSession($t, User $u): string
{
    $res = carryCookies($t, $t->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])
        ->postJson('/v1/auth/login', ['email' => $u->email, 'password' => 'password'])->assertOk());

    return $res->getCookie(config('session.cookie'))->getValue();
}

function actAs($t, User $u)
{
    return $t->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->withSession(['two_factor_passed' => true])->actingAs($u);
}

it('lists own sessions, marks the current one, never exposes payload', function () {
    $current = loginSession($this, $this->user);
    $t = $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com']);
    sessionRow($current, $this->user->id);
    sessionRow('other-sess', $this->user->id, ['last_activity' => time() - 100]);
    sessionRow('not-mine', $this->other->id);

    $res = $t->getJson('/v1/me/sessions')->assertOk()->assertJsonCount(2);
    $rows = collect($res->json());
    expect($rows->firstWhere('id', $current)['current'])->toBeTrue();
    expect($rows->firstWhere('id', 'other-sess')['current'])->toBeFalse();
    expect($rows->first())->toHaveKeys(['id', 'ipAddress', 'userAgent', 'lastActivity', 'current']);
    expect($res->getContent())->not->toContain('SECRET-PAYLOAD')->not->toContain('not-mine');
});

it('revokes another of my sessions', function () {
    sessionRow('other-sess', $this->user->id);
    actAs($this, $this->user)->deleteJson('/v1/me/sessions/other-sess')->assertOk();
    expect(DB::table('sessions')->where('id', 'other-sess')->exists())->toBeFalse();
});

it('password change revokes API tokens and is throttled', function () {
    $this->user->update(['password' => 'old-password-123']);
    $this->user->createToken('t');
    $t = actAs($this, $this->user);
    $good = ['current_password' => 'old-password-123', 'password' => 'a-long-new-passphrase', 'password_confirmation' => 'a-long-new-passphrase'];
    $t->putJson('/v1/me/password', $good)->assertOk();
    expect($this->user->tokens()->count())->toBe(0);
    foreach (range(1, 4) as $_) {
        $t->putJson('/v1/me/password', ['current_password' => 'wrong'] + $good)->assertStatus(422);
    }
    $t->putJson('/v1/me/password', ['current_password' => 'wrong'] + $good)->assertStatus(429);
});

it('cannot revoke someone else\'s session as an editor', function () {
    sessionRow('not-mine', $this->other->id);
    actAs($this, $this->user)->deleteJson('/v1/me/sessions/not-mine')->assertNotFound();
    expect(DB::table('sessions')->where('id', 'not-mine')->exists())->toBeTrue();
});

it('lets an admin revoke anyone\'s session', function () {
    $admin = User::factory()->create(['role' => 'admin', 'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now()]);
    sessionRow('not-mine', $this->other->id);
    actAs($this, $admin)->deleteJson('/v1/me/sessions/not-mine')->assertOk();
    expect(DB::table('sessions')->where('id', 'not-mine')->exists())->toBeFalse();
    expect(ActivityLog::where('action', 'session.revoked')->count())->toBe(1);
});

it('refuses to revoke the current session through this endpoint', function () {
    $current = loginSession($this, $this->user);
    sessionRow($current, $this->user->id);
    $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->deleteJson('/v1/me/sessions/'.$current)->assertStatus(422);
    expect(DB::table('sessions')->where('id', $current)->exists())->toBeTrue();
});

it('changes the password with the current password and drops other sessions', function () {
    $this->user->update(['password' => 'old-password-123']);
    sessionRow('other-sess', $this->user->id);
    $t = actAs($this, $this->user);
    $t->putJson('/v1/me/password', ['current_password' => 'wrong', 'password' => 'a-long-new-passphrase', 'password_confirmation' => 'a-long-new-passphrase'])->assertStatus(422);
    $t->putJson('/v1/me/password', ['current_password' => 'old-password-123', 'password' => 'short', 'password_confirmation' => 'short'])->assertStatus(422);
    $t->putJson('/v1/me/password', ['current_password' => 'old-password-123', 'password' => 'a-long-new-passphrase', 'password_confirmation' => 'a-long-new-passphrase'])->assertOk();
    expect(Hash::check('a-long-new-passphrase', $this->user->fresh()->password))->toBeTrue();
    expect(DB::table('sessions')->where('id', 'other-sess')->exists())->toBeFalse();
});

it('requires authentication', function () {
    $this->getJson('/v1/me/sessions')->assertUnauthorized();
});

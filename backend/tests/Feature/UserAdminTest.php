<?php

use App\Mail\Invitation;
use App\Models\ActivityLog;
use App\Models\User;
use App\Support\AdminGuard;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

beforeEach(function () {
    $this->admin = User::factory()->create(['role' => 'admin', 'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now()]);
    $this->editor = User::factory()->create(['role' => 'editor']);
});

function asUser($t, User $u)
{
    return $t->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->withSession(['two_factor_passed' => true])->actingAs($u);
}

it('lists users for admins only', function () {
    asUser($this, $this->admin)->getJson('/v1/users')->assertOk()->assertJsonCount(2)
        ->assertJsonMissingPath('0.password')->assertJsonMissingPath('0.two_factor_secret');
    asUser($this, $this->editor)->getJson('/v1/users')->assertForbidden();
    asUser($this, $this->editor)->postJson('/v1/users', ['name' => 'X', 'email' => 'x@example.com', 'role' => 'editor'])->assertForbidden();
});

it('invites a user with an unusable password and a reset-style link', function () {
    Mail::fake();
    $res = asUser($this, $this->admin)->postJson('/v1/users', ['name' => 'New Person', 'email' => 'new@example.com', 'role' => 'editor'])
        ->assertCreated();
    $res->assertJsonPath('email', 'new@example.com');
    expect($res->getContent())->not->toContain('token')->not->toContain('password');

    $user = User::where('email', 'new@example.com')->firstOrFail();
    expect($user->role)->toBe('editor');
    expect($user->password)->not->toBeEmpty();

    Mail::assertSent(Invitation::class, function (Invitation $m) use ($user) {
        $m->assertSeeInText('https://admin.hiveecommerce.com/reset-password?token=');
        $m->assertSeeInText('invite=1');
        $m->assertSeeInText(urlencode('new@example.com'));

        return $m->hasTo($user->email);
    });
    expect(ActivityLog::where('action', 'user.invited')->count())->toBe(1);
    expect(ActivityLog::all()->pluck('summary')->implode(' '))->not->toContain('token');
});

it('validates invites', function () {
    Mail::fake();
    asUser($this, $this->admin)->postJson('/v1/users', ['name' => 'X', 'email' => $this->editor->email, 'role' => 'editor'])->assertStatus(422);
    asUser($this, $this->admin)->postJson('/v1/users', ['name' => 'X', 'email' => 'y@example.com', 'role' => 'root'])->assertStatus(422);
    Mail::assertNothingSent();
});

it('the invited user can set a password through the reset endpoint', function () {
    Mail::fake();
    asUser($this, $this->admin)->postJson('/v1/users', ['name' => 'New Person', 'email' => 'new@example.com', 'role' => 'editor'])->assertCreated();
    $url = null;
    Mail::assertSent(Invitation::class, function (Invitation $m) use (&$url) {
        preg_match('#token=([^&\s]+)#', $m->render(), $mm);
        $url = $mm[1] ?? null;

        return true;
    });
    $this->postJson('/v1/auth/reset-password', [
        'token' => $url, 'email' => 'new@example.com', 'password' => 'a-brand-new-passphrase', 'password_confirmation' => 'a-brand-new-passphrase',
    ])->assertOk();
    expect(Hash::check('a-brand-new-passphrase', User::where('email', 'new@example.com')->first()->password))->toBeTrue();
});

it('updates name and role', function () {
    asUser($this, $this->admin)->patchJson("/v1/users/{$this->editor->id}", ['name' => 'Renamed', 'role' => 'admin'])
        ->assertOk()->assertJsonPath('role', 'admin');
    expect($this->editor->fresh()->name)->toBe('Renamed');
});

it('an admin cannot demote or deactivate themselves', function () {
    $other = User::factory()->create(['role' => 'admin']);
    asUser($this, $this->admin)->patchJson("/v1/users/{$this->admin->id}", ['role' => 'editor'])->assertStatus(422);
    asUser($this, $this->admin)->deleteJson("/v1/users/{$this->admin->id}")->assertStatus(422);
    expect($this->admin->fresh()->role)->toBe('admin')->and($this->admin->fresh()->deactivated_at)->toBeNull();
});

it('the last active admin guard refuses with a clear message', function () {
    // Only $this->admin is active; the API self-rule normally fires first, so exercise the guard directly.
    expect(fn () => AdminGuard::assertNotLastAdmin($this->admin))
        ->toThrow(ValidationException::class, 'last active admin');

    $second = User::factory()->create(['role' => 'admin']);
    AdminGuard::assertNotLastAdmin($this->admin); // two active admins: fine
    $second->deactivate();
    expect(fn () => AdminGuard::assertNotLastAdmin($this->admin))->toThrow(ValidationException::class);
});

it('deactivating a user ends their sessions immediately', function () {
    DB::table('sessions')->insert([
        ['id' => 'sess-a', 'user_id' => $this->editor->id, 'ip_address' => '1.1.1.1', 'user_agent' => 'UA', 'payload' => 'x', 'last_activity' => time()],
        ['id' => 'sess-b', 'user_id' => $this->editor->id, 'ip_address' => '1.1.1.2', 'user_agent' => 'UA', 'payload' => 'x', 'last_activity' => time()],
        ['id' => 'sess-c', 'user_id' => $this->admin->id, 'ip_address' => '1.1.1.3', 'user_agent' => 'UA', 'payload' => 'x', 'last_activity' => time()],
    ]);
    $old = $this->editor->remember_token;
    asUser($this, $this->admin)->deleteJson("/v1/users/{$this->editor->id}")->assertOk();
    $this->editor->refresh();
    expect($this->editor->deactivated_at)->not->toBeNull()->and($this->editor->remember_token)->not->toBe($old);
    expect(DB::table('sessions')->where('user_id', $this->editor->id)->count())->toBe(0);
    expect(DB::table('sessions')->where('user_id', $this->admin->id)->count())->toBe(1);
    expect(ActivityLog::where('action', 'user.deactivated')->count())->toBe(1);
});

it('records role changes in the activity log', function () {
    asUser($this, $this->admin)->patchJson("/v1/users/{$this->editor->id}", ['role' => 'admin'])->assertOk();
    expect(ActivityLog::where('action', 'user.updated')->count())->toBe(1);
});

it('lists and filters the activity log for admins only', function () {
    ActivityLog::create(['user_id' => $this->admin->id, 'action' => 'form.published', 'summary' => 'a']);
    ActivityLog::create(['user_id' => $this->editor->id, 'action' => 'form.published', 'summary' => 'b']);
    ActivityLog::create(['user_id' => $this->editor->id, 'action' => 'submission.deleted', 'summary' => 'c']);

    asUser($this, $this->admin)->getJson('/v1/activity')->assertOk()->assertJsonPath('total', 3);
    asUser($this, $this->admin)->getJson('/v1/activity?user='.$this->editor->id)->assertJsonPath('total', 2);
    asUser($this, $this->admin)->getJson('/v1/activity?action=submission.deleted')->assertJsonPath('total', 1)
        ->assertJsonPath('data.0.user.name', $this->editor->name);
    asUser($this, $this->admin)->getJson('/v1/activity?user=abc')->assertStatus(422);
    asUser($this, $this->editor)->getJson('/v1/activity')->assertForbidden();
});

it('an admin demoted mid-request cannot finish an admin action', function () {
    $actor = User::factory()->create(['role' => 'admin', 'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now()]);
    $t = asUser($this, $actor);
    User::whereKey($actor->id)->update(['role' => 'editor']); // committed elsewhere after the request was authenticated
    $t->patchJson("/v1/users/{$this->editor->id}", ['role' => 'admin'])->assertForbidden();
    expect($this->editor->fresh()->role)->toBe('editor');
});

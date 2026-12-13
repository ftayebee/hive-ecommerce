<?php

use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Support\Facades\DB;

it('clears two-factor, ends sessions and tokens, and logs the reset', function () {
    $user = User::factory()->create([
        'email' => 'admin@example.com', 'role' => 'admin',
        'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now(),
    ]);
    $user->forceFill(['two_factor_last_timestamp' => 123456])->save();
    $other = User::factory()->create(['two_factor_secret' => 'JBSWY3DPEHPK3PXQ', 'two_factor_confirmed_at' => now()]);
    DB::table('sessions')->insert([
        ['id' => 's1', 'user_id' => $user->id, 'payload' => 'x', 'last_activity' => time()],
        ['id' => 's2', 'user_id' => $other->id, 'payload' => 'x', 'last_activity' => time()],
    ]);
    $user->createToken('t');
    $other->createToken('t');

    $this->artisan('hive:reset-two-factor', ['email' => 'admin@example.com'])->assertSuccessful();

    $user->refresh();
    expect($user->two_factor_secret)->toBeNull()
        ->and($user->two_factor_confirmed_at)->toBeNull()
        ->and($user->two_factor_last_timestamp)->toBeNull()
        ->and(DB::table('sessions')->pluck('id')->all())->toBe(['s2'])
        ->and($user->tokens()->count())->toBe(0)
        ->and($other->tokens()->count())->toBe(1)
        ->and($other->fresh()->two_factor_confirmed_at)->not->toBeNull();

    $log = ActivityLog::where('action', 'user.two_factor_reset')->sole();
    expect($log->subject_id)->toBe($user->id)->and($log->user_id)->toBeNull();
});

it('fails for an unknown email', function () {
    $this->artisan('hive:reset-two-factor', ['email' => 'nobody@example.com'])->assertFailed();
    expect(ActivityLog::count())->toBe(0);
});

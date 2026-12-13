<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Support\Activity;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

/** Recovery for a lost authenticator: run over SSH on the server. There are no recovery codes. */
class ResetTwoFactor extends Command
{
    protected $signature = 'hive:reset-two-factor {email}';

    protected $description = 'Clear a user\'s two-factor setup and sign them out everywhere (lost authenticator)';

    public function handle(): int
    {
        $user = User::where('email', $this->argument('email'))->first();
        if (! $user) {
            $this->error('No user with that email.');

            return self::FAILURE;
        }

        DB::transaction(function () use ($user) {
            $user->forceFill([
                'two_factor_secret' => null,
                'two_factor_confirmed_at' => null,
                'two_factor_last_timestamp' => null,
            ])->save();
            DB::table('sessions')->where('user_id', $user->getKey())->delete();
            $user->tokens()->delete();
        });
        Cache::forget('two-factor:failures:'.$user->getKey());
        Cache::forget('two-factor:locked:'.$user->getKey());

        Activity::log('user.two_factor_reset', $user, 'Two-factor reset from the command line for '.$user->email);

        $this->info("Two-factor cleared for {$user->email}. All sessions ended; the user sets up two-factor again at next login.");

        return self::SUCCESS;
    }
}

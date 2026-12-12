<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

use function Laravel\Prompts\password;

class CreateAdmin extends Command
{
    protected $signature = 'hive:create-admin {email} {name}';

    protected $description = 'Create an administrator account';

    public function handle(): int
    {
        $email = $this->argument('email');
        if (User::where('email', $email)->exists()) {
            $this->error('A user with that email already exists.');

            return self::FAILURE;
        }

        $pw = password('Password (min 12 characters)', validate: fn (string $v) => strlen($v) < 12 ? 'Use at least 12 characters.' : null);

        User::create(['email' => $email, 'name' => $this->argument('name'), 'password' => $pw, 'role' => 'admin']);
        $this->info("Administrator {$email} created. Two-factor setup is required at first login.");

        return self::SUCCESS;
    }
}

<?php

namespace App\Support;

use App\Models\User;
use Illuminate\Validation\ValidationException;

class AdminGuard
{
    /** Refuse an action that would leave the system without an active admin. */
    public static function assertNotLastAdmin(User $target): void
    {
        $others = User::query()
            ->where('role', 'admin')
            ->whereNull('deactivated_at')
            ->whereKeyNot($target->getKey())
            ->count();

        if ($others === 0) {
            throw ValidationException::withMessages([
                'user' => ['This is the last active admin. Make another user an admin first.'],
            ])->status(422);
        }
    }
}

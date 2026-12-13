<?php

namespace App\Events;

use App\Models\User;
use Illuminate\Foundation\Events\Dispatchable;

class NewDeviceLogin
{
    use Dispatchable;

    public function __construct(public User $user, public string $ip, public string $userAgent) {}
}

<?php

namespace App\Listeners;

use App\Events\NewDeviceLogin;
use App\Notifications\Dispatcher;
use App\Notifications\Message;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\Log;
use Throwable;

class NotifyNewDevice implements ShouldQueue
{
    public function handle(NewDeviceLogin $event): void
    {
        try {
            Dispatcher::dispatch('login.new_device', new Message('New device login', [
                'User' => $event->user->email,
                'IP' => $event->ip,
                'Browser' => mb_substr($event->userAgent, 0, 200),
            ]));
        } catch (Throwable $e) {
            Log::error('New-device notification failed', ['error' => $e->getMessage()]);
        }
    }
}

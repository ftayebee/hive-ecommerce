<?php

namespace App\Listeners;

use App\Notifications\Dispatcher;
use App\Notifications\Message;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Maps a finished deployment to deploy.succeeded / deploy.failed. Task 8 wires the event
 * (any object exposing `deployment` with `status`, `id` and an optional `error`).
 */
class NotifyDeployment
{
    public function handle(object $event): void
    {
        try {
            $d = $event->deployment;
            $status = (string) $d->status;
            if ($status === 'success') { // Deployment stores 'success'; the notification event is deploy.succeeded
                $status = 'succeeded';
            }
            if (! in_array($status, ['succeeded', 'failed'], true)) {
                return;
            }
            $lines = ['Deployment' => '#'.$d->id, 'Status' => $status];
            if (! empty($d->error)) {
                $lines['Error'] = (string) $d->error;
            }
            Dispatcher::dispatch('deploy.'.$status, new Message('Site deployment '.$status, $lines, rtrim((string) config('hive.admin_url'), '/').'/deployments'));
        } catch (Throwable $e) {
            Log::error('Deployment notification failed', ['exception' => $e::class]);
        }
    }
}

<?php

namespace App\Notifications;

use App\Jobs\SendChannelMessage;
use App\Models\Form;
use App\Models\NotificationChannel;
use Illuminate\Support\Facades\Log;
use Throwable;

class Dispatcher
{
    /** Queue a SendChannelMessage per matching channel. Never throws. */
    public static function dispatch(string $event, Message $m, ?string $formKey = null, array $extraEmails = []): void
    {
        $only = null;
        if ($event === 'submission.created' && $formKey !== null) {
            $form = Form::where('key', $formKey)->first();
            $ids = array_map('intval', (array) data_get($form?->published_data, 'notifyChannels', []));
            $only = $ids ?: null;
            if ($only !== null && ! NotificationChannel::whereIn('id', $only)->exists()) {
                // Every selected channel was deleted: notify all subscribed channels rather than nobody.
                Log::warning('Form selects channels but none of its notification channels exist; notifying all subscribed channels', [
                    'form' => $formKey,
                    'channels' => $only,
                ]);
                $only = null;
            }
        }

        $query = NotificationChannel::where('enabled', true);
        if ($only !== null) {
            $query->whereIn('id', $only);
        }

        foreach ($query->get() as $channel) {
            if (! in_array($event, (array) $channel->events, true)) {
                continue;
            }
            if ($formKey !== null && $channel->forms !== null && ! in_array($formKey, $channel->forms, true)) {
                continue;
            }

            try {
                SendChannelMessage::dispatch(
                    $channel->id,
                    $m,
                    $channel->type === 'smtp' ? array_values($extraEmails) : [],
                    $event,
                );
            } catch (Throwable $e) {
                // With a synchronous queue the job runs inline; its failure is already
                // recorded by SendChannelMessage::failed() and must not reach the caller.
                Log::warning('Notification dispatch failed', ['channel' => $channel->id, 'error' => $channel->redact($e->getMessage())]);
            }
        }
    }
}

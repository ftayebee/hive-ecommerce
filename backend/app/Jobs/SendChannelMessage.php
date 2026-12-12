<?php

namespace App\Jobs;

use App\Models\NotificationChannel;
use App\Notifications\Message;
use App\Support\Activity;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use RuntimeException;
use Throwable;

class SendChannelMessage implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable;

    public int $tries = 3;

    public function __construct(
        public int $channelId,
        public Message $message,
        public array $extraEmails = [],
        public ?string $event = null,
    ) {}

    /** @return int[] */
    public function backoff(): array
    {
        return array_map('intval', (array) config('hive.notifications.backoff', [60, 300]));
    }

    public function handle(): void
    {
        $channel = NotificationChannel::find($this->channelId);
        if (! $channel || ! $channel->enabled) {
            return;
        }

        $config = (array) $channel->config;
        if ($channel->type === 'smtp' && $this->extraEmails) {
            $config['to'] = array_values(array_unique(array_merge((array) ($config['to'] ?? []), $this->extraEmails)));
        }
        if ($this->event) {
            $config['_event'] = $this->event;
        }

        try {
            $channel->driver()->send($config, $this->message);
        } catch (Throwable $e) {
            // Transport errors can embed the full URI (webhook URL, bot token); rethrow a redacted copy
            // without chaining so neither failed_jobs nor the log ever sees the secret.
            throw new RuntimeException($channel->redact($e->getMessage()));
        }
    }

    public function failed(?Throwable $e): void
    {
        $channel = NotificationChannel::find($this->channelId);
        $error = $e ? $e->getMessage() : 'unknown error';
        if ($channel) {
            $error = $channel->redact($error);
        }
        Activity::log(
            'notification_failed',
            $channel,
            'Channel '.($channel?->name ?? '#'.$this->channelId).' failed: '.$error,
            null,
        );
    }
}

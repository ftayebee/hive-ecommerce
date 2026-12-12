<?php

namespace App\Notifications\Drivers;

use App\Notifications\Message;
use Illuminate\Support\Facades\Http;

class WebhookDriver implements ChannelDriver
{
    /** The event name travels in `$config['_event']`, set by the job when known. */
    public function send(array $config, Message $m): void
    {
        $body = json_encode([
            'event' => $config['_event'] ?? 'notification',
            'title' => $m->title,
            'lines' => $m->lines,
            'url' => $m->url,
            'sentAt' => now()->toIso8601String(),
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

        $headers = [];
        if (! empty($config['secret'])) {
            $headers['X-Hive-Signature'] = 'sha256='.hash_hmac('sha256', $body, $config['secret']);
        }

        Http::timeout(10)->withHeaders($headers)->withBody($body, 'application/json')
            ->post($config['url'])->throw();
    }
}

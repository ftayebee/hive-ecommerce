<?php

namespace App\Notifications\Drivers;

use App\Notifications\Message;
use Illuminate\Support\Facades\Http;

class SlackDriver implements ChannelDriver
{
    public function send(array $config, Message $m): void
    {
        $esc = fn (string $s) => str_replace(['&', '<', '>'], ['&amp;', '&lt;', '&gt;'], $s);
        $text = '*'.$esc($m->title)."*\n";
        foreach ($m->lines as $label => $value) {
            $text .= $esc((string) $label).': '.$esc((string) $value)."\n";
        }
        if ($m->url) {
            $text .= '<'.$m->url.'|Open in admin>';
        }

        Http::timeout(10)->asJson()->post($config['webhook_url'], ['text' => rtrim($text)])->throw();
    }
}

<?php

namespace App\Notifications\Drivers;

use App\Notifications\Message;
use Illuminate\Support\Facades\Http;

class TelegramDriver implements ChannelDriver
{
    public function send(array $config, Message $m): void
    {
        $esc = fn (string $s) => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
        $text = '<b>'.$esc($m->title)."</b>\n";
        foreach ($m->lines as $label => $value) {
            $text .= '<b>'.$esc((string) $label).':</b> '.$esc((string) $value)."\n";
        }
        if ($m->url) {
            $text .= $esc($m->url);
        }

        Http::timeout(10)->asJson()
            ->post('https://api.telegram.org/bot'.$config['bot_token'].'/sendMessage', [
                'chat_id' => $config['chat_id'],
                'text' => rtrim($text),
                'parse_mode' => 'HTML',
                'disable_web_page_preview' => true,
            ])->throw();
    }
}

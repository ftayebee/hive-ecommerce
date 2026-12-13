<?php

namespace App\Notifications\Drivers;

use App\Mail\ChannelMessage;
use App\Notifications\Message;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use InvalidArgumentException;

class SmtpDriver implements ChannelDriver
{
    /** Name of a throwaway mailer built from this channel's settings (never the global mailer). */
    public static function registerMailer(array $config): string
    {
        $name = 'channel-'.Str::random(10);
        $enc = $config['encryption'] ?? 'tls';
        config(['mail.mailers.'.$name => [
            'transport' => 'smtp',
            'scheme' => $enc === 'ssl' ? 'smtps' : 'smtp',
            'host' => $config['host'],
            'port' => (int) $config['port'],
            'username' => $config['username'] ?? null,
            'password' => $config['password'] ?? null,
            'auto_tls' => $enc !== 'none',
            'require_tls' => $enc === 'tls',
            'timeout' => 15,
        ]]);

        return $name;
    }

    public static function forgetMailer(string $name): void
    {
        $root = Mail::getFacadeRoot();
        if (method_exists($root, 'purge')) {
            $root->purge($name);
        }
        config(['mail.mailers.'.$name => null]);
    }

    public function send(array $config, Message $m): void
    {
        $to = array_values(array_unique(array_filter((array) ($config['to'] ?? []))));
        if (! $to) {
            throw new InvalidArgumentException('No recipients configured.');
        }

        $name = self::registerMailer($config);
        try {
            $mail = new ChannelMessage($m);
            $mail->from($config['from_address'], $config['from_name'] ?? null);
            if ($m->replyTo) {
                $mail->replyTo($m->replyTo);
            }
            Mail::mailer($name)->to($to)->send($mail);
        } finally {
            self::forgetMailer($name);
        }
    }
}

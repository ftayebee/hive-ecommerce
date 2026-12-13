<?php

namespace App\Models;

use App\Notifications\Drivers\ChannelDriver;
use App\Notifications\Drivers\SlackDriver;
use App\Notifications\Drivers\SmtpDriver;
use App\Notifications\Drivers\TelegramDriver;
use App\Notifications\Drivers\WebhookDriver;
use Database\Factories\NotificationChannelFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NotificationChannel extends Model
{
    use HasFactory;

    public const TYPES = ['smtp', 'slack', 'telegram', 'webhook'];

    public const EVENTS = ['submission.created', 'deploy.failed', 'deploy.succeeded', 'login.new_device'];

    /** Config keys that are secrets and never leave the API in full. */
    public const SECRET_KEYS = ['password', 'bot_token', 'secret', 'webhook_url', 'url'];

    protected $guarded = [];

    protected $hidden = ['config'];

    protected function casts(): array
    {
        return [
            'enabled' => 'boolean',
            'is_default_mailer' => 'boolean',
            'config' => 'encrypted:array',
            'events' => 'array',
            'forms' => 'array',
        ];
    }

    protected static function newFactory(): NotificationChannelFactory
    {
        return NotificationChannelFactory::new();
    }

    public function driver(): ChannelDriver
    {
        return match ($this->type) {
            'smtp' => new SmtpDriver,
            'slack' => new SlackDriver,
            'telegram' => new TelegramDriver,
            'webhook' => new WebhookDriver,
        };
    }

    public static function mask(mixed $value): string
    {
        $v = (string) $value;

        return mb_strlen($v) < 8 ? '••••' : '••••'.mb_substr($v, -4);
    }

    public function maskedConfig(): array
    {
        $out = (array) $this->config;
        foreach (self::SECRET_KEYS as $k) {
            if (isset($out[$k]) && $out[$k] !== '') {
                $out[$k] = self::mask($out[$k]);
            }
        }

        return $out;
    }

    /** Remove stored secret values from free text (driver errors can echo URLs and tokens). */
    public function redact(string $text): string
    {
        foreach (self::SECRET_KEYS as $k) {
            $v = (string) (((array) $this->config)[$k] ?? '');
            if ($v !== '') {
                $text = str_replace([$v, urlencode($v)], '••••', $text);
            }
        }

        return $text;
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'type' => $this->type,
            'name' => $this->name,
            'enabled' => $this->enabled,
            'config' => $this->maskedConfig(),
            'events' => $this->events ?? [],
            'forms' => $this->forms,
            'is_default_mailer' => $this->is_default_mailer,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}

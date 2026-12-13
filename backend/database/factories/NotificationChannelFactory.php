<?php

namespace Database\Factories;

use App\Models\NotificationChannel;
use Illuminate\Database\Eloquent\Factories\Factory;

/** @extends Factory<NotificationChannel> */
class NotificationChannelFactory extends Factory
{
    protected $model = NotificationChannel::class;

    public function definition(): array
    {
        return [
            'type' => 'webhook',
            'name' => 'Webhook',
            'enabled' => true,
            'config' => ['url' => 'https://hooks.example.com/hive', 'secret' => 'whsec_1234567890'],
            'events' => ['submission.created'],
            'forms' => null,
            'is_default_mailer' => false,
        ];
    }

    public function slack(): static
    {
        return $this->state(fn () => [
            'type' => 'slack',
            'name' => 'Slack',
            'config' => ['webhook_url' => 'https://hooks.slack.com/services/T000/B000/XXXXXXXXXXXX'],
        ]);
    }

    public function telegram(): static
    {
        return $this->state(fn () => [
            'type' => 'telegram',
            'name' => 'Telegram',
            'config' => ['bot_token' => '123456:ABCDEFGHIJKLMNOP', 'chat_id' => '-100123'],
        ]);
    }

    public function smtp(): static
    {
        return $this->state(fn () => [
            'type' => 'smtp',
            'name' => 'SMTP',
            'config' => [
                'host' => 'smtp.example.com', 'port' => 587, 'encryption' => 'tls',
                'username' => 'mailer', 'password' => 'super-secret-pass',
                'from_address' => 'hive@example.com', 'from_name' => 'Hive', 'to' => ['team@example.com'],
            ],
        ]);
    }

    public function disabled(): static
    {
        return $this->state(fn () => ['enabled' => false]);
    }
}

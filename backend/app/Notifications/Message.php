<?php

namespace App\Notifications;

class Message
{
    /** @param array<string, string> $lines label => value */
    public function __construct(
        public string $title,
        public array $lines = [],
        public ?string $url = null,
        public ?string $replyTo = null,
    ) {}
}

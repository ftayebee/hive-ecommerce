<?php

namespace App\Notifications\Drivers;

use App\Notifications\Message;

interface ChannelDriver
{
    /** Deliver the message. Throws on failure. */
    public function send(array $config, Message $m): void;
}

<?php

namespace App\Mail;

use App\Notifications\Message;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class ChannelMessage extends Mailable
{
    public function __construct(public Message $message) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: $this->message->title);
    }

    public function content(): Content
    {
        $text = '';
        foreach ($this->message->lines as $label => $value) {
            $text .= $label.': '.$value."\n";
        }
        if ($this->message->url) {
            $text .= "\n".$this->message->url."\n";
        }

        return new Content(text: 'mail.plain', with: ['body' => $text]);
    }
}

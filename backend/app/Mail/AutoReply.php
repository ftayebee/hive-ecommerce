<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class AutoReply extends Mailable
{
    public string $subjectLine;

    public string $bodyText;

    public function __construct(string $subject, string $body, string $name = '')
    {
        $name = trim($name);
        $this->subjectLine = str_replace('{name}', $name, $subject) ?: 'Thanks for getting in touch';
        $this->bodyText = str_replace('{name}', $name, $body);
    }

    public function envelope(): Envelope
    {
        return new Envelope(subject: $this->subjectLine);
    }

    public function content(): Content
    {
        return new Content(text: 'mail.plain', with: ['body' => $this->bodyText]);
    }
}

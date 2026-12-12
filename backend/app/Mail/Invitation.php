<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** Plain-text invite carrying a password-set link. The link is the only place the token appears. */
class Invitation extends Mailable
{
    public function __construct(public string $name, public string $url) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: 'You have been invited to the Hive admin');
    }

    public function content(): Content
    {
        $body = "Hi {$this->name},\n\nYou have been invited to the Hive admin. Set your password to get started:\n\n{$this->url}\n\n"
            .'The link expires in one hour; after that use Forgot password on the sign-in page. If you were not expecting this, ignore this email.';

        return new Content(text: 'mail.plain', with: ['body' => $body]);
    }
}

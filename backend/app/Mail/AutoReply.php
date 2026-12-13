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
        $name = self::cleanName($name);
        $this->subjectLine = str_replace('{name}', $name, $subject) ?: 'Thanks for getting in touch';
        $this->bodyText = str_replace('{name}', $name, $body);
    }

    /** The name comes from a visitor: keep it a plain short name, never a link or address. */
    public static function cleanName(string $name): string
    {
        $name = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $name) ?? '';
        $tokens = preg_split('/\s+/u', trim($name), -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $tokens = array_filter($tokens, fn (string $t) => ! preg_match('#://|www\.|@|\w\.\w#iu', $t));
        $name = mb_substr(implode(' ', $tokens), 0, 40);

        return trim($name) === '' ? 'there' : trim($name);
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

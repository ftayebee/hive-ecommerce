<?php

namespace App\Listeners;

use App\Events\SubmissionReceived;
use App\Mail\AutoReply;
use App\Models\Form;
use App\Models\NotificationChannel;
use App\Notifications\Dispatcher;
use App\Notifications\Drivers\SmtpDriver;
use App\Notifications\Message;
use App\Support\Activity;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class NotifySubmission implements ShouldQueue
{
    public function handle(SubmissionReceived $event): void
    {
        try {
            $this->notify($event);
        } catch (Throwable $e) {
            // The lead is already stored; notification trouble must never surface to the visitor.
            Log::error('Submission notification failed', ['error' => $e->getMessage()]);
        }

        try {
            $this->autoReply($event);
        } catch (Throwable $e) {
            Log::error('Auto-reply failed', ['error' => $e->getMessage()]);
            Activity::log('notification_failed', null, 'Auto-reply failed for submission #'.$event->submission->id, null);
        }
    }

    private function notify(SubmissionReceived $event): void
    {
        $s = $event->submission;
        $config = (array) (Form::where('key', $s->form_key)->first()?->published_data ?? []);

        $labels = [];
        foreach ((array) ($config['fields'] ?? []) as $f) {
            $labels[$f['name']] = $f['label'] ?? $f['name'];
        }
        $lines = [];
        foreach ((array) $s->data as $k => $v) {
            $lines[$labels[$k] ?? $k] = is_array($v) ? implode(', ', $v) : (string) $v;
        }
        if ($s->page) {
            $lines['Page'] = $s->page;
        }

        $email = $s->data['email'] ?? null;
        $message = new Message(
            'New '.($config['title'] ?? $s->form_key).' submission',
            $lines,
            rtrim((string) config('hive.admin_url'), '/').'/submissions/'.$s->id,
            is_string($email) ? $email : null,
        );

        Dispatcher::dispatch('submission.created', $message, $s->form_key, (array) ($config['notifyEmails'] ?? []));
    }

    private function autoReply(SubmissionReceived $event): void
    {
        $s = $event->submission;
        $reply = (array) data_get(Form::where('key', $s->form_key)->first()?->published_data, 'autoReply', []);
        $email = $s->data['email'] ?? null;
        if (empty($reply['enabled']) || ! is_string($email) || $email === '') {
            return;
        }

        $mail = new AutoReply((string) ($reply['subject'] ?? ''), (string) ($reply['body'] ?? ''), (string) ($s->data['name'] ?? ''));

        $channel = NotificationChannel::where('type', 'smtp')->where('enabled', true)->where('is_default_mailer', true)->first();
        if (! $channel) {
            Mail::to($email)->send($mail);

            return;
        }

        $cfg = (array) $channel->config;
        $mail->from($cfg['from_address'], $cfg['from_name'] ?? null);
        $name = SmtpDriver::registerMailer($cfg);
        try {
            Mail::mailer($name)->to($email)->send($mail);
        } finally {
            SmtpDriver::forgetMailer($name);
        }
    }
}

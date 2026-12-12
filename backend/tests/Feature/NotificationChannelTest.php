<?php

use App\Jobs\SendChannelMessage;
use App\Mail\AutoReply;
use App\Mail\ChannelMessage;
use App\Models\ActivityLog;
use App\Models\Form;
use App\Models\NotificationChannel;
use App\Models\Submission;
use App\Models\User;
use Database\Seeders\FormSeeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;

beforeEach(function () {
    config(['hive.notifications.backoff' => [0, 0]]);
    $this->seed(FormSeeder::class);
    $this->admin = User::factory()->create(['role' => 'admin', 'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now()]);
    $this->editor = User::factory()->create(['role' => 'editor']);
});

function smtpPayload(array $over = []): array
{
    return array_replace_recursive([
        'type' => 'smtp', 'name' => 'Main SMTP', 'events' => ['submission.created'],
        'config' => [
            'host' => 'smtp.example.com', 'port' => 587, 'encryption' => 'tls', 'username' => 'mailer',
            'password' => 'super-secret-pass', 'from_address' => 'hive@example.com', 'from_name' => 'Hive',
            'to' => ['team@example.com'],
        ],
    ], $over);
}

function actingAdmin($t)
{
    return $t->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->withSession(['two_factor_passed' => true])->actingAs($t->admin);
}

it('secrets are encrypted at rest', function () {
    actingAdmin($this)->postJson('/v1/notification-channels', smtpPayload())->assertCreated();

    $raw = DB::table('notification_channels')->value('config');
    expect($raw)->not->toContain('super-secret-pass')->not->toContain('smtp.example.com');
    expect(NotificationChannel::first()->config['password'])->toBe('super-secret-pass');
});

it('API masks secrets', function () {
    NotificationChannel::factory()->smtp()->create();
    NotificationChannel::factory()->slack()->create();
    NotificationChannel::factory()->telegram()->create();
    NotificationChannel::factory()->create();

    $res = actingAdmin($this)->getJson('/v1/notification-channels')->assertOk();
    $raw = $res->getContent();

    expect($raw)->not->toContain('super-secret-pass')->not->toContain('XXXXXXXXXXXX')
        ->not->toContain('ABCDEFGHIJKLMNOP')->not->toContain('whsec_1234567890');
    $by = collect($res->json('data'))->keyBy('type');
    expect($by['smtp']['config']['password'])->toBe('••••pass');
    expect($by['slack']['config']['webhook_url'])->toBe('••••XXXX');
    expect($by['telegram']['config']['bot_token'])->toBe('••••MNOP');
    expect($by['webhook']['config']['secret'])->toBe('••••7890');
});

it('masks short secrets entirely', function () {
    expect(NotificationChannel::mask('abc'))->toBe('••••');
});

it('PATCH with masked value keeps secret', function () {
    $c = NotificationChannel::factory()->smtp()->create();

    actingAdmin($this)->patchJson("/v1/notification-channels/{$c->id}", [
        'name' => 'Renamed', 'config' => ['password' => '••••pass', 'host' => 'mail.example.com'],
    ])->assertOk()->assertJsonPath('data.name', 'Renamed');
    $c->refresh();
    expect($c->config['password'])->toBe('super-secret-pass')->and($c->config['host'])->toBe('mail.example.com');

    actingAdmin($this)->patchJson("/v1/notification-channels/{$c->id}", ['config' => ['host' => 'x.example.com']])->assertOk();
    expect($c->refresh()->config['password'])->toBe('super-secret-pass');

    actingAdmin($this)->patchJson("/v1/notification-channels/{$c->id}", ['config' => ['password' => 'brand-new-pass']])->assertOk();
    expect($c->refresh()->config['password'])->toBe('brand-new-pass');
});

it('test endpoint reports driver error', function () {
    Http::fake(['*' => Http::response('boom', 500)]);
    $c = NotificationChannel::factory()->slack()->create();

    $res = actingAdmin($this)->postJson("/v1/notification-channels/{$c->id}/test")->assertStatus(422);
    expect($res->json('ok'))->toBeFalse();
    expect($res->json('message'))->not->toBe('')->not->toContain('XXXXXXXXXXXX');
});

it('test endpoint succeeds and sends the webhook signature', function () {
    Http::fake(['*' => Http::response('ok')]);
    $c = NotificationChannel::factory()->create();

    actingAdmin($this)->postJson("/v1/notification-channels/{$c->id}/test")->assertOk()->assertJson(['ok' => true]);

    Http::assertSent(function ($r) {
        $expected = 'sha256='.hash_hmac('sha256', $r->body(), 'whsec_1234567890');

        return $r->url() === 'https://hooks.example.com/hive'
            && $r->header('X-Hive-Signature')[0] === $expected
            && $r['title'] === 'Hive test notification';
    });
});

it('editor gets 403', function () {
    $c = NotificationChannel::factory()->create();
    $as = fn () => $this->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->withSession(['two_factor_passed' => true])->actingAs($this->editor);

    $as()->getJson('/v1/notification-channels')->assertForbidden();
    $as()->postJson('/v1/notification-channels', smtpPayload())->assertForbidden();
    $as()->patchJson("/v1/notification-channels/{$c->id}", ['name' => 'x'])->assertForbidden();
    $as()->deleteJson("/v1/notification-channels/{$c->id}")->assertForbidden();
    $as()->postJson("/v1/notification-channels/{$c->id}/test")->assertForbidden();
});

it('validates config per type and deletes', function () {
    actingAdmin($this)->postJson('/v1/notification-channels', ['type' => 'slack', 'name' => 'S', 'config' => ['webhook_url' => 'nope']])
        ->assertStatus(422);
    $id = actingAdmin($this)->postJson('/v1/notification-channels', ['type' => 'telegram', 'name' => 'T', 'config' => ['bot_token' => '1:abc', 'chat_id' => '5']])
        ->assertCreated()->json('data.id');
    actingAdmin($this)->deleteJson("/v1/notification-channels/{$id}")->assertOk();
    expect(NotificationChannel::count())->toBe(0);
});

it('only one channel is the default mailer', function () {
    $a = NotificationChannel::factory()->smtp()->create(['is_default_mailer' => true]);
    $id = actingAdmin($this)->postJson('/v1/notification-channels', smtpPayload(['is_default_mailer' => true]))->assertCreated()->json('data.id');

    expect($a->refresh()->is_default_mailer)->toBeFalse();
    expect(NotificationChannel::find($id)->is_default_mailer)->toBeTrue();
});

it('keeps the submission when every channel fails', function () {
    Http::fake(['*' => Http::response('down', 500)]);
    NotificationChannel::factory()->slack()->create(['events' => ['submission.created']]);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertJson(['ok' => true]);

    expect(Submission::count())->toBe(1);
    expect(ActivityLog::where('action', 'notification_failed')->count())->toBe(1);
});

it('retries a failing channel three times, then logs one failure', function () {
    config(['queue.default' => 'database']);
    Http::fake(['*' => Http::response('down', 500)]);
    NotificationChannel::factory()->slack()->create(['events' => ['submission.created']]);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertJson(['ok' => true]);
    expect(Submission::count())->toBe(1);

    $this->artisan('queue:work --stop-when-empty --tries=3')->run();

    Http::assertSentCount(3);
    expect(ActivityLog::where('action', 'notification_failed')->count())->toBe(1);
    expect(DB::table('jobs')->count())->toBe(0);
});

it('notifies a healthy channel even when another one is down', function () {
    Http::fake(['hooks.slack.com/*' => Http::response('down', 500), 'hooks.example.com/*' => Http::response('ok')]);
    NotificationChannel::factory()->slack()->create();
    NotificationChannel::factory()->create();

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();

    Http::assertSent(fn ($r) => str_contains($r->url(), 'hooks.example.com') && str_contains($r['title'], 'submission'));
});

it('sends SMTP through a transport built from the channel, with notifyEmails', function () {
    Mail::fake();
    NotificationChannel::factory()->smtp()->create();
    $form = Form::where('key', 'contact')->first();
    $form->update(['published_data' => array_merge($form->published_data, ['notifyEmails' => ['sales@example.com']])]);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();

    Mail::assertSent(ChannelMessage::class, fn ($m) => $m->hasTo('team@example.com') && $m->hasTo('sales@example.com')
        && ($m->replyTo[0]['address'] ?? null) === 'ada@example.com' && ($m->from[0]['address'] ?? null) === 'hive@example.com');
});

it('sends an auto-reply with {name} through the app mailer or the default SMTP channel', function () {
    Mail::fake();
    $form = Form::where('key', 'contact')->first();
    $form->update(['published_data' => array_merge($form->published_data, [
        'autoReply' => ['enabled' => true, 'subject' => 'Thanks {name}', 'body' => 'Hi {name}, we got it.'],
    ])]);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    Mail::assertSent(AutoReply::class, fn ($m) => $m->hasTo('ada@example.com') && $m->subjectLine === 'Thanks Ada Lovelace'
        && $m->bodyText === 'Hi Ada Lovelace, we got it.');

    NotificationChannel::factory()->smtp()->create(['is_default_mailer' => true, 'events' => []]);
    $this->postJson('/v1/forms/contact/submit', validContact(['message' => 'A second and different message here.']))->assertOk();
    Mail::assertSent(AutoReply::class, 2);
    Mail::assertSent(AutoReply::class, fn ($m) => ($m->from[0]['address'] ?? null) === 'hive@example.com');
});

it('queues the channel job with three tries and config backoff', function () {
    $job = new SendChannelMessage(1, new App\Notifications\Message('x'));
    expect($job->tries)->toBe(3)->and($job->backoff())->toBe([0, 0]);
});

it('renders text emails without HTML-escaping', function () {
    $lines = ['Message' => "I'm interested in Q&A"];
    $cm = new ChannelMessage(new App\Notifications\Message('T', $lines));
    $text = view('mail.plain', $cm->content()->with)->render();
    expect($text)->toContain("I'm interested in Q&A")->not->toContain('&amp;')->not->toContain('&#039;');

    $ar = new AutoReply('Hi', "Q&A isn't escaped", 'Ada');
    expect(view('mail.plain', $ar->content()->with)->render())->toContain("Q&A isn't escaped");
});

it('does not leak secrets into failed_jobs when a transport error echoes the URI', function () {
    config(['queue.default' => 'database']);
    Http::fake(['*' => fn () => throw new Illuminate\Http\Client\ConnectionException(
        'cURL error 6: Could not resolve host for https://api.telegram.org/bot123456:ABCDEFGHIJKLMNOP/sendMessage')]);
    NotificationChannel::factory()->telegram()->create();

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    $this->artisan('queue:work --stop-when-empty --tries=3')->run();

    $failed = DB::table('failed_jobs')->pluck('exception')->implode("\n");
    expect($failed)->toContain('Could not resolve host')->not->toContain('ABCDEFGHIJKLMNOP');
    expect(ActivityLog::where('action', 'notification_failed')->pluck('summary')->implode(' '))->not->toContain('ABCDEFGHIJKLMNOP');
});

it('keeps visitor-supplied auto-reply names plain', function () {
    $m = new AutoReply('Thanks {name}', 'Hi {name}', 'Claim prize at http://evil.com');
    expect($m->subjectLine.$m->bodyText)->not->toContain('evil')->not->toContain('http');
    foreach (['evil.com', 'a@b.co', 'www.x.org', ''] as $n) {
        expect((new AutoReply('{name}', '', $n))->subjectLine)->toBe('there');
    }
    expect((new AutoReply('{name}', '', "Ada\r\nBcc: x"))->subjectLine)->toBe('Ada Bcc: x');
    expect(mb_strlen((new AutoReply('{name}', '', str_repeat('a', 100)))->subjectLine))->toBe(40);
});

it('requires STARTTLS for tls encryption only', function () {
    $base = ['host' => 'h.example.com', 'port' => 587];
    $tls = App\Notifications\Drivers\SmtpDriver::registerMailer($base + ['encryption' => 'tls']);
    $ssl = App\Notifications\Drivers\SmtpDriver::registerMailer($base + ['encryption' => 'ssl']);
    $none = App\Notifications\Drivers\SmtpDriver::registerMailer($base + ['encryption' => 'none']);
    expect(config("mail.mailers.$tls.require_tls"))->toBeTrue();
    expect(config("mail.mailers.$ssl.require_tls"))->toBeFalse();
    expect(config("mail.mailers.$none.require_tls"))->toBeFalse()->and(config("mail.mailers.$none.auto_tls"))->toBeFalse();
});

it('never saves a masked-looking secret that is not the current mask', function () {
    $c = NotificationChannel::factory()->smtp()->create();

    actingAdmin($this)->patchJson("/v1/notification-channels/{$c->id}", ['config' => ['password' => '••••zzzz']])->assertOk();

    expect($c->refresh()->config['password'])->toBe('super-secret-pass');
});

it('accepts a numeric telegram chat_id', function () {
    $id = actingAdmin($this)->postJson('/v1/notification-channels', [
        'type' => 'telegram', 'name' => 'T', 'config' => ['bot_token' => '1:abcdefgh', 'chat_id' => -100123],
    ])->assertCreated()->json('data.id');

    expect(NotificationChannel::find($id)->config['chat_id'])->toBe('-100123');
});

it('masks the generic webhook url and keeps it on a masked PATCH', function () {
    $c = NotificationChannel::factory()->create(['config' => ['url' => 'https://hooks.zapier.com/hooks/catch/123/tokenabcd', 'secret' => null]]);

    $res = actingAdmin($this)->getJson('/v1/notification-channels')->assertOk();
    expect($res->getContent())->not->toContain('tokenabcd');
    expect($res->json('data.0.config.url'))->toBe('••••abcd');

    actingAdmin($this)->patchJson("/v1/notification-channels/{$c->id}", ['name' => 'Zap', 'config' => ['url' => '••••abcd']])->assertOk();
    expect($c->refresh()->config['url'])->toBe('https://hooks.zapier.com/hooks/catch/123/tokenabcd');
});

it('redacts the webhook url from failed_jobs when an error echoes it', function () {
    config(['queue.default' => 'database']);
    Http::fake(['*' => fn () => throw new Illuminate\Http\Client\ConnectionException(
        'cURL error 6: Could not resolve host for https://hooks.zapier.com/hooks/catch/123/tokenabcd')]);
    NotificationChannel::factory()->create(['config' => ['url' => 'https://hooks.zapier.com/hooks/catch/123/tokenabcd', 'secret' => null]]);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    $this->artisan('queue:work --stop-when-empty --tries=3')->run();

    expect(DB::table('failed_jobs')->pluck('exception')->implode("\n"))->toContain('Could not resolve host')->not->toContain('tokenabcd');
});

it('removes a deleted channel from every form draft and published notifyChannels', function () {
    $gone = NotificationChannel::factory()->create();
    $kept = NotificationChannel::factory()->slack()->create();
    $contact = Form::where('key', 'contact')->first();
    $contact->forceFill([
        'published_data' => array_merge($contact->published_data, ['notifyChannels' => [$gone->id, $kept->id]]),
        'draft_data' => array_merge($contact->published_data, ['notifyChannels' => [$gone->id], 'title' => 'Draft']),
    ])->save();
    $other = Form::where('key', '!=', 'contact')->first();
    $other->forceFill(['published_data' => array_merge($other->published_data, ['notifyChannels' => [$gone->id]])])->save();
    $version = $contact->published_version;

    actingAdmin($this)->deleteJson("/v1/notification-channels/{$gone->id}")->assertOk();

    $contact->refresh();
    $other->refresh();
    expect($contact->published_data['notifyChannels'])->toBe([$kept->id])
        ->and($contact->draft_data['notifyChannels'])->toBe([])
        ->and($contact->draft_data['title'])->toBe('Draft')
        ->and($contact->published_version)->toBe($version)
        ->and($other->published_data['notifyChannels'])->toBe([])
        ->and($other->draft_data)->toBeNull();
});

<?php

use App\Events\SubmissionReceived;
use App\Models\Form;
use App\Models\Submission;
use App\Models\User;
use Database\Seeders\FormSeeder;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Http;

beforeEach(function () {
    $this->seed(FormSeeder::class);
    $this->admin = User::factory()->create(['role' => 'admin']);
});

it('stores a valid contact submission and returns ok', function () {
    Event::fake([SubmissionReceived::class]);
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertExactJson(['ok' => true]);

    $s = Submission::first();
    expect($s->form_key)->toBe('contact')
        ->and($s->status)->toBe('new')
        ->and($s->form_version)->toBe(1)
        ->and($s->page)->toBe('/contact')
        ->and($s->data['email'])->toBe('ada@example.com')
        ->and($s->data['consent'])->toBeTrue()
        ->and($s->ip_hash)->toHaveLength(64);
    Event::assertDispatchedTimes(SubmissionReceived::class, 1);
});

it('returns 422 with field errors in the old shape', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['message' => 'short', 'name' => '', 'consent' => false, 'email' => 'nope']))
        ->assertStatus(422)
        ->assertJson([
            'ok' => false,
            'message' => 'Please check the highlighted fields.',
            'errors' => [
                'message' => 'Please add a little more detail (at least 10 characters).',
                'name' => 'Please enter your name.',
                'email' => 'Please enter a valid email address.',
                'consent' => 'Please confirm you agree so we can reply.',
            ],
        ]);
    expect(Submission::count())->toBe(0);
});

it('rejects a select value that is not an option', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['interest' => 'Selling kidneys']))
        ->assertStatus(422)->assertJsonPath('errors.interest', 'Please choose a valid option.');
});

it('honeypot filled returns 200 ok and stores nothing', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['website' => 'http://spam']))->assertOk()->assertExactJson(['ok' => true]);
    expect(Submission::count())->toBe(0);
});

it('elapsed 2000 returns 200 ok and stores nothing', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['elapsed' => 2000]))->assertOk()->assertExactJson(['ok' => true]);
    expect(Submission::count())->toBe(0);
});

it('6th valid submission from same IP in 15 min returns 429', function () {
    foreach (range(1, 5) as $i) {
        $this->postJson('/v1/forms/contact/submit', validContact(['message' => "Message number $i about growth."]))->assertOk();
    }
    $this->postJson('/v1/forms/contact/submit', validContact(['message' => 'Message number 6 about growth.']))
        ->assertStatus(429)
        ->assertJson(['ok' => false, 'message' => 'Too many submissions. Please try again later or email us directly.']);
    expect(Submission::count())->toBe(5);
});

it('counts only valid submissions against the rate limit', function () {
    foreach (range(1, 8) as $i) {
        $this->postJson('/v1/forms/contact/submit', validContact(['message' => 'x']))->assertStatus(422);
    }
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
});

it('uses CF-Connecting-IP to separate callers when trusted', function () {
    config(['hive.trust_cf_ip' => true]);
    foreach (range(1, 5) as $i) {
        $this->withHeader('CF-Connecting-IP', '1.1.1.1')->postJson('/v1/forms/contact/submit', validContact(['message' => "Message number $i about growth."]))->assertOk();
    }
    $this->withHeader('CF-Connecting-IP', '1.1.1.1')->postJson('/v1/forms/contact/submit', validContact(['message' => 'Another long message here.']))->assertStatus(429);
    $this->withHeader('CF-Connecting-IP', '2.2.2.2')->postJson('/v1/forms/contact/submit', validContact(['message' => 'Another long message here.']))->assertOk();
});

it('ignores a spoofed CF-Connecting-IP when not trusted', function () {
    config(['hive.trust_cf_ip' => false]);
    foreach (range(1, 5) as $i) {
        $this->withHeader('CF-Connecting-IP', "9.9.9.$i")->postJson('/v1/forms/contact/submit', validContact(['message' => "Message number $i about growth."]))->assertOk();
    }
    $this->withHeader('CF-Connecting-IP', '8.8.8.8')->postJson('/v1/forms/contact/submit', validContact(['message' => 'Another long message here.']))->assertStatus(429);
});

it('follows X-Forwarded-For only when trusted proxies are configured', function () {
    config(['hive.trusted_proxies' => '*']);
    foreach (range(1, 5) as $i) {
        $this->withHeader('X-Forwarded-For', '5.5.5.5')->postJson('/v1/forms/contact/submit', validContact(['message' => "Message number $i about growth."]))->assertOk();
    }
    $this->withHeader('X-Forwarded-For', '5.5.5.5')->postJson('/v1/forms/contact/submit', validContact(['message' => 'Another long message here.']))->assertStatus(429);
    $this->withHeader('X-Forwarded-For', '6.6.6.6')->postJson('/v1/forms/contact/submit', validContact(['message' => 'Another long message here.']))->assertOk();
});

it('ignores X-Forwarded-For when no trusted proxies are configured', function () {
    config(['hive.trusted_proxies' => '']);
    foreach (range(1, 5) as $i) {
        $this->withHeader('X-Forwarded-For', "7.7.7.$i")->postJson('/v1/forms/contact/submit', validContact(['message' => "Message number $i about growth."]))->assertOk();
    }
    $this->withHeader('X-Forwarded-For', '8.8.8.8')->postJson('/v1/forms/contact/submit', validContact(['message' => 'Another long message here.']))->assertStatus(429);
});

it('a duplicate does not consume a rate limit slot', function () {
    foreach (range(1, 4) as $i) {
        $this->postJson('/v1/forms/contact/submit', validContact(['message' => "Message number $i about growth."]))->assertOk();
    }
    foreach (range(1, 5) as $i) {
        $this->postJson('/v1/forms/contact/submit', validContact(['message' => 'Message number 1 about growth.']))->assertOk();
    }
    $this->postJson('/v1/forms/contact/submit', validContact(['message' => 'Message number 5 about growth.']))->assertOk();
    expect(Submission::count())->toBe(5);
});

it('an identical submission in flight (lock held) is stored only once', function () {
    Event::fake([SubmissionReceived::class]);
    $payload = validContact();
    $stored = ['company' => 'Analytical Co', 'consent' => true, 'email' => 'ada@example.com',
        'message' => $payload['message'], 'name' => 'Ada Lovelace'];
    ksort($stored);
    $ipHash = hash('sha256', '127.0.0.1'.config('app.key'));
    $hash = hash('sha256', 'contact'.$ipHash.json_encode($stored, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

    $lock = Cache::lock('submit:'.$hash, 10);
    expect($lock->get())->toBeTrue();
    $this->postJson('/v1/forms/contact/submit', $payload)->assertOk()->assertJson(['ok' => true]);
    $lock->release();

    expect(Submission::count())->toBe(0);
    Event::assertNotDispatched(SubmissionReceived::class);
});

it('more than three links in a textarea is rejected', function () {
    $msg = 'See http://a.com http://b.com https://c.com https://d.com please';
    $this->postJson('/v1/forms/contact/submit', validContact(['message' => $msg]))
        ->assertStatus(422)->assertJsonPath('errors.message', 'Please include no more than three links.');
});

it('body over 20000 bytes returns 413', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['message' => str_repeat('a', 21000)]))
        ->assertStatus(413)->assertJson(['ok' => false, 'message' => 'Request too large.']);
});

it('turnstile secret set and token invalid returns 400', function () {
    config(['hive.turnstile.secret' => 'sekret']);
    Http::fake(['challenges.cloudflare.com/*' => Http::response(['success' => false])]);
    $this->postJson('/v1/forms/contact/submit', validContact(['turnstile' => 'bad']))
        ->assertStatus(400)
        ->assertJson(['ok' => false, 'message' => 'Verification failed. Please refresh the page and try again.']);
    expect(Submission::count())->toBe(0);
});

it('turnstile secret set and token valid passes', function () {
    config(['hive.turnstile.secret' => 'sekret']);
    Http::fake(['challenges.cloudflare.com/*' => Http::response(['success' => true])]);
    $this->postJson('/v1/forms/contact/submit', validContact(['turnstile' => 'good']))->assertOk();
    Http::assertSent(fn ($r) => $r['secret'] === 'sekret' && $r['response'] === 'good');
});

it('unknown form returns 404 {ok:false}', function () {
    $this->postJson('/v1/forms/nope/submit', validContact())
        ->assertStatus(404)->assertExactJson(['ok' => false, 'message' => 'Unknown form.']);
});

it('invalid JSON returns 400', function () {
    $this->call('POST', '/v1/forms/contact/submit', [], [], [], ['CONTENT_TYPE' => 'application/json'], '{not json')
        ->assertStatus(400)->assertExactJson(['ok' => false, 'message' => 'Invalid request.']);
});

it('ignores keys not in config', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['evil' => 'x', 'status' => 'closed']))->assertOk();
    expect(array_keys(Submission::first()->data))->not->toContain('evil', 'status');
});

it('strips control characters, trims and truncates to the field max', function () {
    $this->postJson('/v1/forms/contact/submit', validContact(['name' => "  Ada\x00\x07 ".str_repeat('z', 200)]))->assertOk();
    $name = Submission::first()->data['name'];
    expect(mb_strlen($name))->toBe(120)->and($name)->toStartWith('Ada z');
});

it('stores service only for service-inquiry', function () {
    $p = validContact(['service' => str_repeat('s', 200)]);
    unset($p['company']);
    $this->postJson('/v1/forms/service-inquiry/submit', $p)->assertOk();
    expect(mb_strlen(Submission::first()->data['service']))->toBe(120);

    Submission::query()->delete();
    $this->postJson('/v1/forms/contact/submit', validContact(['service' => 'x']))->assertOk();
    expect(Submission::first()->data)->not->toHaveKey('service');
});

it('validates against the version the site was built with', function () {
    $form = Form::where('key', 'contact')->first();
    $cfg = $form->published_data;
    $cfg['fields'][] = ['name' => 'phone', 'type' => 'tel', 'label' => 'Phone', 'required' => true,
        'visible' => true, 'width' => 'full', 'step' => 1];
    $form->saveDraft($cfg, $this->admin);
    $form->publish($this->admin);

    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 1]))->assertOk();
    expect(Submission::first()->form_version)->toBe(1);
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 2]))
        ->assertStatus(422)->assertJsonPath('errors.phone', 'Please enter your phone.');
    // unknown / missing version falls back to the current published config
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 99]))->assertStatus(422);
    $p = validContact();
    unset($p['version']);
    $this->postJson('/v1/forms/contact/submit', $p)->assertStatus(422);
});

it('validates a version more than 10 behind against the current published config', function () {
    $form = Form::where('key', 'contact')->first();
    $cfg = $form->published_data;
    for ($v = 2; $v <= 12; $v++) {
        $form->saveDraft($cfg, $this->admin); // unchanged config, so v1 to v12 all accept the payload
        $form->publish($this->admin);
    }
    $cfg['fields'][] = ['name' => 'phone', 'type' => 'tel', 'label' => 'Phone', 'required' => true,
        'visible' => true, 'width' => 'full', 'step' => 1];
    $form->saveDraft($cfg, $this->admin);
    $form->publish($this->admin);
    expect($form->fresh()->published_version)->toBe(13);

    // v1 and v2 are 12 and 11 behind: outside the last 10 revisions, so the current (phone required) rules apply.
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 1]))
        ->assertStatus(422)->assertJsonPath('errors.phone', 'Please enter your phone.');
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 2]))
        ->assertStatus(422)->assertJsonPath('errors.phone', 'Please enter your phone.');
    // v3 is exactly 10 behind: still honoured.
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 3]))->assertOk();
    expect(Submission::sole()->form_version)->toBe(3);
});

it('ignores unpublished drafts', function () {
    $form = Form::where('key', 'contact')->first();
    $cfg = $form->published_data;
    $cfg['fields'][] = ['name' => 'phone', 'type' => 'tel', 'label' => 'Phone', 'required' => true,
        'visible' => true, 'width' => 'full', 'step' => 1];
    $form->saveDraft($cfg, $this->admin);

    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    $this->postJson('/v1/forms/contact/submit', validContact(['version' => 1, 'message' => 'A different long message.']))->assertOk();
});

it('stores an identical resubmission within 60 seconds only once', function () {
    Event::fake([SubmissionReceived::class]);
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk()->assertJson(['ok' => true]);
    expect(Submission::count())->toBe(1);
    Event::assertDispatchedTimes(SubmissionReceived::class, 1);
});

it('stores an identical resubmission again after 60 seconds', function () {
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    $this->travel(61)->seconds();
    $this->postJson('/v1/forms/contact/submit', validContact())->assertOk();
    expect(Submission::count())->toBe(2);
});

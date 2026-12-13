<?php

use App\Jobs\SendChannelMessage;
use App\Models\Deployment;
use App\Models\Form;
use App\Models\NotificationChannel;
use App\Models\User;
use App\Publishing\PublishesSite;
use App\Publishing\PublishService;
use Database\Seeders\FormSeeder;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Queue;

const GH_TOKEN = 'ghp_testtoken_abcdefghijklmnop';
const CB_SECRET = 'callback-secret-123';

beforeEach(function () {
    config([
        'hive.github.token' => GH_TOKEN,
        'hive.github.repo' => 'acme/site',
        'hive.github.workflow' => 'site-publish.yml',
        'hive.github.ref' => 'main',
        'hive.deploy_callback_secret' => CB_SECRET,
    ]);
    $this->admin = User::factory()->create(['role' => 'admin', 'two_factor_secret' => 'JBSWY3DPEHPK3PXP', 'two_factor_confirmed_at' => now()]);
    $this->editor = User::factory()->create(['role' => 'editor']);
});

function deployCallback(mixed $t, int $id, array $body, ?string $secret = CB_SECRET, ?string $signature = null): mixed
{
    $raw = json_encode(array_key_exists('deploymentId', $body) ? $body : ['deploymentId' => $id] + $body);
    $sig = $signature ?? 'sha256='.hash_hmac('sha256', $raw, (string) $secret);

    return $t->call('POST', "/v1/deployments/{$id}/status", [], [], [], [
        'CONTENT_TYPE' => 'application/json',
        'HTTP_ACCEPT' => 'application/json',
        'HTTP_X_HIVE_SIGNATURE' => $sig,
    ], $raw);
}

function publishAsAdmin(mixed $t): mixed
{
    return $t->withHeaders(['Origin' => 'https://admin.hiveecommerce.com'])->withSession(['two_factor_passed' => true])->actingAs($t->admin);
}

it('binds PublishesSite to the publish service', function () {
    expect(app(PublishesSite::class))->toBeInstanceOf(PublishService::class);
});

it('runs one build at a time and queues exactly one follow-up', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    foreach (range(1, 5) as $i) {
        app(PublishService::class)->request($this->admin, "click $i");
    }
    expect(Deployment::count())->toBe(2)
        ->and(Deployment::whereNotNull('dispatched_at')->count())->toBe(1);
    Http::assertSentCount(1);
});

it('sends the documented GitHub dispatch request', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $d = app(PublishService::class)->request($this->admin, 'Manual');

    Http::assertSent(fn ($r) => $r->method() === 'POST'
        && $r->url() === 'https://api.github.com/repos/acme/site/actions/workflows/site-publish.yml/dispatches'
        && $r->hasHeader('Authorization', 'Bearer '.GH_TOKEN)
        && $r['ref'] === 'main'
        && $r['inputs'] === ['deployment_id' => (string) $d->id]);
    expect($d->status)->toBe('queued')->and($d->dispatched_at)->not->toBeNull()
        ->and($d->user_id)->toBe($this->admin->id)->and($d->reason)->toBe('Manual');
});

it('dispatches the queued build when the running one finishes', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $first = app(PublishService::class)->request($this->admin, 'one');
    $second = app(PublishService::class)->request($this->admin, 'two');
    expect($second->dispatched_at)->toBeNull();

    deployCallback($this, $first->id, ['status' => 'running', 'runUrl' => 'https://github.com/acme/site/actions/runs/1'])->assertOk();
    expect($first->fresh()->status)->toBe('running')->and($first->fresh()->started_at)->not->toBeNull()
        ->and($first->fresh()->run_url)->toBe('https://github.com/acme/site/actions/runs/1');
    Http::assertSentCount(1);

    deployCallback($this, $first->id, ['status' => 'success'])->assertOk();

    expect($first->fresh()->status)->toBe('success')->and($first->fresh()->finished_at)->not->toBeNull()
        ->and($second->fresh()->dispatched_at)->not->toBeNull();
    Http::assertSentCount(2);
    Http::assertSent(fn ($r) => $r['inputs'] === ['deployment_id' => (string) $second->id]);
});

it('rejects a callback with a bad signature', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $d = app(PublishService::class)->request($this->admin, 'one');

    deployCallback($this, $d->id, ['status' => 'success'], 'wrong-secret')->assertUnauthorized();
    deployCallback($this, $d->id, ['status' => 'success'], signature: '')->assertUnauthorized();
    deployCallback($this, $d->id, ['status' => 'success'], signature: hash_hmac('sha256', json_encode(['deploymentId' => $d->id, 'status' => 'success']), CB_SECRET))->assertUnauthorized();

    expect($d->fresh()->status)->toBe('queued')->and($d->fresh()->finished_at)->toBeNull();
});

it('rejects every callback when no secret is configured', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $d = app(PublishService::class)->request($this->admin, 'one');
    config(['hive.deploy_callback_secret' => '']);

    deployCallback($this, $d->id, ['status' => 'success'], '')->assertUnauthorized();
    expect($d->fresh()->status)->toBe('queued');
});

it('only moves status forward and ignores late callbacks', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $d = app(PublishService::class)->request($this->admin, 'one');

    deployCallback($this, $d->id, ['status' => 'failed', 'message' => 'Build broke'])->assertOk();
    deployCallback($this, $d->id, ['status' => 'running'])->assertOk();
    deployCallback($this, $d->id, ['status' => 'success'])->assertOk();

    expect($d->fresh()->status)->toBe('failed')->and($d->fresh()->message)->toBe('Build broke');
});

it('validates the callback status', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $d = app(PublishService::class)->request($this->admin, 'one');

    deployCallback($this, $d->id, ['status' => 'queued'])->assertUnprocessable();
    expect($d->fresh()->status)->toBe('queued');
});

it('expires a deployment silent for 30 minutes and dispatches the queued one', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $first = app(PublishService::class)->request($this->admin, 'one');
    $second = app(PublishService::class)->request($this->admin, 'two');

    $this->travel(29)->minutes();
    $this->artisan('hive:expire-deployments')->assertSuccessful();
    expect($first->fresh()->status)->toBe('queued');

    $this->travel(2)->minutes();
    $this->artisan('hive:expire-deployments')->assertSuccessful();

    expect($first->fresh()->status)->toBe('failed')
        ->and($first->fresh()->message)->toBe('No status from the build for 30 minutes.')
        ->and($second->fresh()->dispatched_at)->not->toBeNull();
    Http::assertSentCount(2);
});

it('marks a deployment failed when GitHub refuses the dispatch', function () {
    Http::fake(['api.github.com/*' => Http::response(['message' => 'Workflow does not have workflow_dispatch trigger'], 422)]);

    $d = app(PublishService::class)->request($this->admin, 'one');

    $d->refresh();
    expect($d->status)->toBe('failed')
        ->and($d->message)->toContain('422')
        ->and($d->message)->not->toContain(GH_TOKEN)
        ->and($d->finished_at)->not->toBeNull();
});

it('does not throw and hides the token when GitHub cannot be reached', function () {
    Http::fake(['api.github.com/*' => fn () => throw new ConnectionException('cURL error for Bearer '.GH_TOKEN)]);

    $d = app(PublishService::class)->request($this->admin, 'one')->refresh();

    expect($d->status)->toBe('failed')->and($d->message)->not->toContain(GH_TOKEN);
});

it('notifies deploy.failed', function () {
    Queue::fake();
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $failed = NotificationChannel::factory()->slack()->create(['events' => ['deploy.failed']]);
    NotificationChannel::factory()->create(['events' => ['deploy.succeeded']]);

    $d = app(PublishService::class)->request($this->admin, 'one');
    deployCallback($this, $d->id, ['status' => 'failed', 'message' => 'Build broke'])->assertOk();

    Queue::assertPushed(SendChannelMessage::class, 1);
    Queue::assertPushed(SendChannelMessage::class, fn ($job) => $job->channelId === $failed->id);
});

it('notifies deploy.succeeded', function () {
    Queue::fake();
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    NotificationChannel::factory()->slack()->create(['events' => ['deploy.failed']]);
    $ok = NotificationChannel::factory()->create(['events' => ['deploy.succeeded']]);

    $d = app(PublishService::class)->request($this->admin, 'one');
    deployCallback($this, $d->id, ['status' => 'success'])->assertOk();

    Queue::assertPushed(SendChannelMessage::class, 1);
    Queue::assertPushed(SendChannelMessage::class, fn ($job) => $job->channelId === $ok->id);
});

it('POST /v1/publish is admin only and returns 202', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);

    $this->actingAs($this->editor)->postJson('/v1/publish')->assertForbidden();

    publishAsAdmin($this)->postJson('/v1/publish', ['reason' => 'Rebuild please'])
        ->assertStatus(202)
        ->assertJsonPath('status', 'queued')
        ->assertJsonPath('reason', 'Rebuild please')
        ->assertJsonPath('user', $this->admin->name);
    expect(Deployment::count())->toBe(1);
});

it('lists deployments and the current one', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    expect($this->actingAs($this->editor)->getJson('/v1/deployments/current')->assertOk()->getContent())->toBe('null');

    $first = app(PublishService::class)->request($this->admin, 'one');
    $second = app(PublishService::class)->request($this->admin, 'two');

    $list = $this->actingAs($this->editor)->getJson('/v1/deployments')->assertOk()->json();
    expect(array_column($list, 'id'))->toBe([$second->id, $first->id]);

    $this->getJson('/v1/deployments/current')->assertOk()->assertJsonPath('id', $first->id);

    deployCallback($this, $first->id, ['status' => 'success'])->assertOk();
    $this->getJson('/v1/deployments/current')->assertJsonPath('id', $second->id);
    deployCallback($this, $second->id, ['status' => 'success'])->assertOk();
    $this->getJson('/v1/deployments/current')->assertJsonPath('id', $second->id)->assertJsonPath('status', 'success');
});

it('lists at most 20 deployments', function () {
    foreach (range(1, 25) as $i) {
        Deployment::create(['status' => 'success', 'reason' => "r$i"]);
    }
    $this->actingAs($this->editor)->getJson('/v1/deployments')->assertOk()->assertJsonCount(20)->assertJsonPath('0.reason', 'r25');
});

it('fills lastDeployment on the dashboard', function () {
    Deployment::create(['status' => 'success', 'reason' => 'old']);
    $new = Deployment::create(['status' => 'failed', 'reason' => 'new', 'message' => 'x']);

    $this->actingAs($this->editor)->getJson('/v1/dashboard')->assertOk()
        ->assertJsonPath('lastDeployment.id', $new->id)
        ->assertJsonPath('lastDeployment.status', 'failed');
});

it('rejects a signed callback replayed against another deployment', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $first = app(PublishService::class)->request($this->admin, 'one');
    $second = app(PublishService::class)->request($this->admin, 'two');
    $second->forceFill(['dispatched_at' => now()])->save();

    // correctly signed, but the body names the first deployment
    deployCallback($this, $second->id, ['deploymentId' => $first->id, 'status' => 'failed'])->assertUnauthorized();
    // correctly signed, but no deploymentId at all
    $raw = json_encode(['status' => 'failed']);
    $this->call('POST', "/v1/deployments/{$second->id}/status", [], [], [], [
        'CONTENT_TYPE' => 'application/json', 'HTTP_ACCEPT' => 'application/json',
        'HTTP_X_HIVE_SIGNATURE' => 'sha256='.hash_hmac('sha256', $raw, CB_SECRET),
    ], $raw)->assertUnauthorized();

    expect($second->fresh()->status)->toBe('queued')->and($first->fresh()->status)->toBe('queued');
});

it('self-heals a waiting follow-up with nothing in flight on the expire sweep', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    // a finished build whose hand-over never happened, plus its orphaned follow-up
    Deployment::create(['status' => 'success', 'reason' => 'done', 'dispatched_at' => now(), 'finished_at' => now()]);
    $orphan = Deployment::create(['reason' => 'waiting']);

    $this->artisan('hive:expire-deployments')->assertSuccessful();

    expect($orphan->fresh()->dispatched_at)->not->toBeNull();
    Http::assertSentCount(1);
    Http::assertSent(fn ($r) => $r['inputs'] === ['deployment_id' => (string) $orphan->id]);
});

it('request() dispatches an orphaned follow-up instead of absorbing into it forever', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $orphan = Deployment::create(['reason' => 'waiting']);

    $d = app(PublishService::class)->request($this->admin, 'click');

    expect($d->id)->toBe($orphan->id)->and($d->dispatched_at)->not->toBeNull()
        ->and(Deployment::count())->toBe(1);
    Http::assertSentCount(1);
});

it('a form publish survives a publish lock timeout and the sweep retries it', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    config(['hive.publish_lock_wait' => 0]);
    $this->seed(FormSeeder::class);
    $form = Form::where('key', 'contact')->first();
    $form->saveDraft(array_merge($form->published_data, ['title' => 'New title']), $this->editor);

    $lock = Cache::lock('hive:publish', 30);
    expect($lock->get())->toBeTrue();

    $this->actingAs($this->editor)->postJson('/v1/forms/contact/publish')->assertOk()
        ->assertJsonPath('deployment', null)
        ->assertJsonPath('message', 'Published. The site rebuild could not be queued; it will retry automatically.')
        ->assertJsonPath('published.title', 'New title');
    expect(Deployment::count())->toBe(0)->and(Cache::get(PublishService::PENDING_KEY))->toBe('Form contact published');
    Http::assertNothingSent();

    $lock->release();
    $this->artisan('hive:expire-deployments')->assertSuccessful();

    expect(Deployment::sole())->reason->toBe('Form contact published')->dispatched_at->not->toBeNull()
        ->and(Cache::has(PublishService::PENDING_KEY))->toBeFalse();
    Http::assertSentCount(1);
});

it('POST /v1/publish answers 503 when the publish lock is busy', function () {
    config(['hive.publish_lock_wait' => 0]);
    $lock = Cache::lock('hive:publish', 30);
    $lock->get();

    publishAsAdmin($this)->postJson('/v1/publish')->assertStatus(503);
    expect(Cache::get(PublishService::PENDING_KEY))->toBe('Manual rebuild');
    $lock->release();
});

it('does not expire a build that reported running after the sweep scanned it', function () {
    Http::fake(['api.github.com/*' => Http::response(null, 204)]);
    $d = app(PublishService::class)->request($this->admin, 'one');
    $this->travel(31)->minutes();

    // Simulate a "running" callback landing between the scan and the locked update.
    $fired = false;
    Deployment::retrieved(function () use (&$fired, $d) {
        if (! $fired) {
            $fired = true;
            DB::table('deployments')->where('id', $d->id)->update(['status' => 'running', 'started_at' => now()]);
        }
    });

    $this->artisan('hive:expire-deployments')->assertSuccessful();

    expect($d->fresh()->status)->toBe('running')->and($d->fresh()->message)->toBeNull();
});

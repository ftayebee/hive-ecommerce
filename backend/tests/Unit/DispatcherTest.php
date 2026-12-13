<?php

use App\Jobs\SendChannelMessage;
use App\Models\Form;
use App\Models\NotificationChannel;
use App\Notifications\Dispatcher;
use App\Notifications\Message;
use Database\Seeders\FormSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Queue;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

function sentChannelIds(): array
{
    return Queue::pushed(SendChannelMessage::class)->map->channelId->sort()->values()->all();
}

beforeEach(function () {
    Queue::fake();
    $this->msg = new Message('Hello', ['A' => 'b']);
});

it('routes by event', function () {
    $a = NotificationChannel::factory()->create(['events' => ['submission.created']]);
    NotificationChannel::factory()->slack()->create(['events' => ['deploy.failed']]);

    Dispatcher::dispatch('submission.created', $this->msg);

    expect(sentChannelIds())->toBe([$a->id]);
});

it('respects the channel forms filter', function () {
    $all = NotificationChannel::factory()->create(['forms' => null]);
    $match = NotificationChannel::factory()->slack()->create(['forms' => ['contact']]);
    NotificationChannel::factory()->telegram()->create(['forms' => ['growth-audit']]);

    Dispatcher::dispatch('submission.created', $this->msg, 'contact');

    expect(sentChannelIds())->toBe([$all->id, $match->id]);
});

it('respects the form notifyChannels selection', function () {
    $this->seed(FormSeeder::class);
    $picked = NotificationChannel::factory()->create();
    NotificationChannel::factory()->slack()->create();
    $form = Form::where('key', 'contact')->first();
    $form->update(['published_data' => array_merge($form->published_data, ['notifyChannels' => [$picked->id, 9999]])]);

    Dispatcher::dispatch('submission.created', $this->msg, 'contact');

    expect(sentChannelIds())->toBe([$picked->id]);
});

it('adds notifyEmails to the SMTP recipients only', function () {
    $smtp = NotificationChannel::factory()->smtp()->create();
    NotificationChannel::factory()->slack()->create();

    Dispatcher::dispatch('submission.created', $this->msg, 'contact', ['extra@example.com']);

    $jobs = Queue::pushed(SendChannelMessage::class);
    expect($jobs->firstWhere('channelId', $smtp->id)->extraEmails)->toBe(['extra@example.com']);
    expect($jobs->where('channelId', '!=', $smtp->id)->first()->extraEmails)->toBe([]);
});

it('skips disabled channels', function () {
    NotificationChannel::factory()->disabled()->create();

    Dispatcher::dispatch('submission.created', $this->msg);

    Queue::assertNothingPushed();
});

it('falls back to every subscribed channel and warns when none of the selected channels exist', function () {
    $this->seed(FormSeeder::class);
    $a = NotificationChannel::factory()->create();
    $b = NotificationChannel::factory()->slack()->create();
    NotificationChannel::factory()->telegram()->create(['events' => ['deploy.failed']]);
    $form = Form::where('key', 'contact')->first();
    $form->update(['published_data' => array_merge($form->published_data, ['notifyChannels' => [9998, 9999]])]);
    Log::spy();

    Dispatcher::dispatch('submission.created', $this->msg, 'contact');

    expect(sentChannelIds())->toBe([$a->id, $b->id]);
    Log::shouldHaveReceived('warning')->withArgs(fn ($msg, $ctx = []) => str_contains($msg, 'none of its notification channels exist') && ($ctx['form'] ?? null) === 'contact')->once();
});

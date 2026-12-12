<?php

use App\Models\Form;
use App\Models\Submission;
use App\Models\User;
use Database\Seeders\FormSeeder;

it('zero-fills 30 days and counts ISO weeks', function () {
    $this->travelTo(now()->parse('2026-12-09 12:00:00')); // Wednesday; this week starts Mon 7th
    $this->seed(FormSeeder::class);
    $mk = fn (string $at) => Submission::create(['form_key' => 'contact', 'data' => ['a' => 1]])->forceFill(['created_at' => $at])->save();
    $mk('2026-12-09 08:00:00');
    $mk('2026-12-07 00:00:00');
    $mk('2026-12-06 23:59:59'); // last week (Sunday)
    $mk('2026-11-30 00:00:00'); // last week (Monday)
    $mk('2026-11-29 23:59:59'); // before last week
    $mk('2026-10-01 00:00:00'); // outside daily window

    $u = User::factory()->create(['role' => 'editor']);
    $r = $this->actingAs($u)->getJson('/v1/dashboard')->assertOk();

    expect($r->json('leads.thisWeek'))->toBe(2);
    expect($r->json('leads.lastWeek'))->toBe(2);
    $daily = $r->json('leads.daily');
    expect($daily)->toHaveCount(30);
    expect($daily[0]['date'])->toBe('2026-11-10');
    expect($daily[29]['date'])->toBe('2026-12-09');
    expect($daily[29]['count'])->toBe(1);
    expect(collect($daily)->sum('count'))->toBe(5);
    expect($r->json('latestSubmissions'))->toHaveCount(5);
    expect($r->json('lastDeployment'))->toBeNull();
    expect($r->json('pendingDrafts'))->toBe(0);
});

it('counts forms with pending drafts', function () {
    $this->seed(FormSeeder::class);
    $f = Form::first();
    $f->forceFill(['draft_data' => $f->published_data])->save();
    $u = User::factory()->create(['role' => 'editor']);
    $this->actingAs($u)->getJson('/v1/dashboard')->assertOk()->assertJsonPath('pendingDrafts', 1);
});

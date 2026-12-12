<?php

use App\Models\ActivityLog;
use App\Models\Submission;
use App\Models\User;
use Database\Seeders\FormSeeder;

function mkSub(array $over = []): Submission
{
    return Submission::create($over + [
        'form_key' => 'contact',
        'data' => ['name' => 'Ann', 'email' => 'ann@example.com', 'message' => 'Hello there friend'],
        'status' => 'new',
    ]);
}

beforeEach(function () {
    $this->seed(FormSeeder::class);
    $this->editor = User::factory()->create(['role' => 'editor']);
});

it('requires authentication', function () {
    $this->getJson('/v1/submissions')->assertUnauthorized();
});

it('filters by form, status and q and paginates', function () {
    mkSub();
    mkSub(['form_key' => 'growth-audit', 'status' => 'closed', 'data' => ['name' => 'Bob', 'email' => 'bob@acme.io', 'company' => '100%_Co']]);
    mkSub(['data' => ['name' => 'Cy', 'email' => 'cy@x.com', 'message' => 'plain', 'other' => 'ann']]);

    $a = $this->actingAs($this->editor);
    expect($a->getJson('/v1/submissions?form=growth-audit')->assertOk()->json('data'))->toHaveCount(1);
    expect($a->getJson('/v1/submissions?status=new')->json('data'))->toHaveCount(2);
    expect($a->getJson('/v1/submissions?q=ann@example')->json('data'))->toHaveCount(1);
    expect($a->getJson('/v1/submissions?q=acme')->json('data'))->toHaveCount(1);
    expect($a->getJson('/v1/submissions?q='.urlencode('%'))->json('data'))->toHaveCount(1);
    expect($a->getJson('/v1/submissions?q='.urlencode('_'))->json('data'))->toHaveCount(1);
    expect($a->getJson('/v1/submissions?q=ann')->json('data'))->toHaveCount(1); // 'other' field not searched
});

it('filters by date range', function () {
    $old = mkSub();
    $old->forceFill(['created_at' => '2026-01-05 10:00:00'])->save();
    mkSub();
    $r = $this->actingAs($this->editor)->getJson('/v1/submissions?from=2026-01-01&to=2026-01-05');
    expect($r->json('data'))->toHaveCount(1);
});

it('paginates 25 per page newest first', function () {
    foreach (range(1, 30) as $i) {
        mkSub(['data' => ['name' => "n$i", 'email' => 'e@x.com']]);
    }
    $r = $this->actingAs($this->editor)->getJson('/v1/submissions')->assertOk();
    expect($r->json('data'))->toHaveCount(25);
    expect($r->json('meta.total'))->toBe(30);
    expect($r->json('meta.last_page'))->toBe(2);
    expect($r->json('data.0.data.name'))->toBe('n30');
    expect($this->actingAs($this->editor)->getJson('/v1/submissions?page=2')->json('data'))->toHaveCount(5);
});

it('shows a submission with field labels', function () {
    $s = mkSub();
    $r = $this->actingAs($this->editor)->getJson("/v1/submissions/{$s->id}")->assertOk();
    expect($r->json('data.id'))->toBe($s->id);
    expect($r->json('data.fieldLabels.name'))->toBeString();
});

it('status change writes activity log, notes alone do not', function () {
    $s = mkSub();
    $this->actingAs($this->editor)->patchJson("/v1/submissions/{$s->id}", ['notes' => 'called'])->assertOk();
    expect(ActivityLog::count())->toBe(0);

    $this->actingAs($this->editor)->patchJson("/v1/submissions/{$s->id}", ['status' => 'contacted'])->assertOk();
    expect($s->fresh()->status)->toBe('contacted');
    expect($s->fresh()->notes)->toBe('called');
    expect(ActivityLog::where('action', 'submission.status')->count())->toBe(1);
});

it('rejects an invalid status', function () {
    $s = mkSub();
    $this->actingAs($this->editor)->patchJson("/v1/submissions/{$s->id}", ['status' => 'bogus'])->assertStatus(422);
});

it('lets an editor delete', function () {
    $s = mkSub();
    $this->actingAs($this->editor)->deleteJson("/v1/submissions/{$s->id}")->assertOk();
    expect(Submission::count())->toBe(0);
});

it('exports csv with union of fields and neutralised formulas', function () {
    mkSub(['data' => ['name' => '=SUM(1)', 'email' => 'a@x.com', '=cmd' => 'v'], 'page' => '/contact']);
    mkSub(['data' => ['name' => 'Bob', 'company' => 'Acme, Inc'], 'status' => 'closed']);
    mkSub(['form_key' => 'growth-audit', 'data' => ['name' => 'Z']]);

    $res = $this->actingAs($this->editor)->get('/v1/submissions/export.csv?form=contact');
    $res->assertOk();
    expect($res->headers->get('content-type'))->toContain('text/csv');
    $csv = $res->streamedContent();
    $rows = array_map('str_getcsv', array_filter(explode("\n", trim($csv))));
    expect($rows)->toHaveCount(3);
    expect($rows[0])->toBe(['id', 'form', 'status', 'created_at', 'page', 'name', 'email', "'=cmd", 'company']);
    expect(collect($rows)->flatten()->contains("'=SUM(1)"))->toBeTrue();
    expect($csv)->toContain('"Acme, Inc"');
});

it('searches case-insensitively', function () {
    mkSub();
    expect($this->actingAs($this->editor)->getJson('/v1/submissions?q=ann')->json('data'))->toHaveCount(1);
    expect($this->actingAs($this->editor)->getJson('/v1/submissions?q=HELLO')->json('data'))->toHaveCount(1);
});

it('exports every row and field beyond one chunk', function () {
    $oldest = mkSub(['data' => ['name' => 'old', 'legacy_note' => 'x']]); // id 1, oldest
    $oldest->forceFill(['created_at' => '2020-01-01 00:00:00'])->save();

    $now = now()->toDateTimeString();
    $rows = [];
    foreach (range(1, 505) as $i) {
        $rows[] = ['form_key' => 'contact', 'data' => json_encode(['name' => "n$i"]), 'status' => 'new', 'created_at' => $now, 'updated_at' => $now];
    }
    foreach (array_chunk($rows, 100) as $c) {
        Submission::insert($c);
    }

    $csv = $this->actingAs($this->editor)->get('/v1/submissions/export.csv')->streamedContent();
    $rows = array_filter(explode("\n", trim($csv)));
    expect($rows)->toHaveCount(507);
    expect($rows[0])->toContain('legacy_note');
});

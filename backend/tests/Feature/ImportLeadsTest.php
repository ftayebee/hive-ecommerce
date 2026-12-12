<?php

use App\Models\Submission;

function leadsFile(array $lines): string
{
    $p = tempnam(sys_get_temp_dir(), 'leads');
    file_put_contents($p, implode("\n", $lines)."\n");

    return $p;
}

it('imports lines idempotently keeping the original timestamp', function () {
    $p = leadsFile([
        json_encode(['form' => 'contact', 'at' => '2026-11-20T10:00:00+00:00', 'name' => 'A', 'email' => 'a@x.com', 'page' => '/contact']),
        json_encode(['form' => 'growth-audit', 'at' => '2026-11-21T10:00:00+00:00', 'name' => 'B', 'email' => 'b@x.com']),
        json_encode(['form' => 'mystery', 'at' => '2026-11-22T10:00:00+00:00', 'name' => 'C']),
    ]);

    $this->artisan('hive:import-leads', ['path' => $p])->expectsOutput('Imported 3, skipped 0')->assertSuccessful();
    expect(Submission::count())->toBe(3);
    $s = Submission::where('form_key', 'contact')->first();
    expect($s->created_at->toIso8601String())->toBe('2026-11-20T10:00:00+00:00');
    expect($s->status)->toBe('new');
    expect($s->page)->toBe('/contact');
    expect($s->form_version)->toBeNull();
    expect($s->ip_hash)->toBeNull();
    expect($s->data)->toBe(['name' => 'A', 'email' => 'a@x.com']);
    expect(Submission::where('form_key', 'mystery')->exists())->toBeTrue();

    $this->artisan('hive:import-leads', ['path' => $p])->expectsOutput('Imported 0, skipped 3')->assertSuccessful();
    expect(Submission::count())->toBe(3);
});

it('counts invalid lines as skipped and carries on', function () {
    $p = leadsFile([
        'not json',
        json_encode(['at' => '2026-11-20T10:00:00+00:00', 'name' => 'no form']),
        '',
        json_encode(['form' => 'contact', 'at' => '2026-11-20T10:00:00+00:00', 'name' => 'A']),
    ]);
    $this->artisan('hive:import-leads', ['path' => $p])->expectsOutput('Imported 1, skipped 2')->assertSuccessful();
});

it('fails on a missing file', function () {
    $this->artisan('hive:import-leads', ['path' => '/nope/leads.jsonl'])->assertFailed();
});

it('prunes old submissions and keeps recent ones', function () {
    $old = Submission::create(['form_key' => 'contact', 'data' => ['a' => 1]]);
    $old->forceFill(['created_at' => now()->subMonths(25)])->save();
    $new = Submission::create(['form_key' => 'contact', 'data' => ['a' => 1]]);
    $new->forceFill(['created_at' => now()->subMonths(23)])->save();

    $this->artisan('hive:prune-submissions')->assertSuccessful();
    expect(Submission::pluck('id')->all())->toBe([$new->id]);
});

<?php

use Illuminate\Console\Scheduling\Event;
use Illuminate\Console\Scheduling\Schedule;

function scheduled(): array
{
    $out = [];
    foreach (app(Schedule::class)->events() as $e) {
        /** @var Event $e */
        $out[trim(str_replace([PHP_BINARY, "'artisan'", 'artisan', '"'], '', (string) $e->command))] = $e;
    }

    return $out;
}

it('registers every scheduled command with its frequency', function () {
    $events = scheduled();
    $expect = [
        'backup:run --only-db' => '0 2 * * *',
        'backup:clean' => '30 2 * * *',
        'queue:work --stop-when-empty' => '* * * * *',
        'hive:prune-submissions' => '0 3 * * *',
        'hive:expire-deployments' => '*/5 * * * *',
    ];
    foreach ($expect as $cmd => $cron) {
        $match = collect($events)->first(fn ($e, $k) => str_contains($k, $cmd));
        expect($match)->not->toBeNull("missing {$cmd}");
        expect($match->expression)->toBe($cron);
    }
    expect(collect($events)->filter(fn ($e, $k) => str_contains($k, 'hive:prune-submissions'))->count())->toBe(1);
    expect(collect($events)->filter(fn ($e, $k) => str_contains($k, 'hive:expire-deployments'))->count())->toBe(1);
});

it('does not overlap the queue worker or the backup jobs', function () {
    foreach (['queue:work', 'backup:run', 'backup:clean'] as $cmd) {
        $e = collect(scheduled())->first(fn ($e, $k) => str_contains($k, $cmd));
        expect($e->withoutOverlapping)->toBeTrue("{$cmd} may overlap");
    }
    $by = fn (string $c) => collect(scheduled())->first(fn ($e, $k) => str_contains($k, $c));
    expect($by('queue:work')->expiresAt)->toBe(5)
        ->and($by('backup:run')->expiresAt)->toBe(60)
        ->and($by('backup:clean')->expiresAt)->toBe(60);
    expect((string) $by('queue:work')->command)->toContain('--max-time=50')->toContain('--tries=3');
});

it('backs up only the database to a private local disk with 14 daily kept', function () {
    expect(config('backup.backup.source.files.include'))->toBe([]);
    expect(config('backup.backup.destination.disks'))->toBe(['backups']);
    expect(config('filesystems.disks.backups.driver'))->toBe('local');
    expect(config('filesystems.disks.backups.root'))->toBe(storage_path('app/backups'))
        ->not->toContain('public')->not->toContain('app/private');
    expect(config('backup.cleanup.default_strategy.keep_daily_backups_for_days'))->toBe(14);
    expect(config('backup.backup.password'))->toBeNull();
});

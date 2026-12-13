<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Schedule::command('backup:run --only-db')->dailyAt('02:00')->withoutOverlapping(60);
Schedule::command('backup:clean')->dailyAt('02:30')->withoutOverlapping(60);
Schedule::command('queue:work --stop-when-empty --max-time=50 --tries=3')->everyMinute()->withoutOverlapping(5);
Schedule::command('hive:prune-submissions')->dailyAt('03:00');
Schedule::command('hive:expire-deployments')->everyFiveMinutes();

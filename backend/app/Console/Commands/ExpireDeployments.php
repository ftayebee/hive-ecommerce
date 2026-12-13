<?php

namespace App\Console\Commands;

use App\Publishing\PublishService;
use Illuminate\Console\Command;

class ExpireDeployments extends Command
{
    protected $signature = 'hive:expire-deployments';

    protected $description = 'Fail site builds with no status for 30 minutes, retry pending publishes and dispatch a waiting follow-up';

    public function handle(PublishService $publisher): int
    {
        $n = $publisher->expireSilent(30);
        $this->info("Expired {$n} deployment(s).");

        // Self-heal: a publish that could not be queued, or a follow-up left waiting with nothing in flight.
        if ($publisher->retryPending()) {
            $this->info('Queued a previously failed publish request.');
        }
        if ($publisher->dispatchNext()) {
            $this->info('Dispatched a waiting deployment.');
        }

        return self::SUCCESS;
    }
}

<?php

namespace App\Console\Commands;

use App\Publishing\PublishService;
use Illuminate\Console\Command;

class ExpireDeployments extends Command
{
    protected $signature = 'hive:expire-deployments';

    protected $description = 'Fail site builds with no status for 30 minutes and dispatch the queued follow-up';

    public function handle(PublishService $publisher): int
    {
        $n = $publisher->expireSilent(30);
        $this->info("Expired {$n} deployment(s).");

        return self::SUCCESS;
    }
}

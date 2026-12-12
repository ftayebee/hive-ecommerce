<?php

namespace App\Console\Commands;

use App\Models\Submission;
use Illuminate\Console\Command;

class PruneSubmissions extends Command
{
    protected $signature = 'hive:prune-submissions';

    protected $description = 'Delete submissions older than the retention period';

    public function handle(): int
    {
        $months = max(1, (int) config('hive.retention_months'));
        $deleted = Submission::where('created_at', '<', now()->subMonths($months))->delete();
        $this->line("Pruned {$deleted} submissions older than {$months} months");

        return self::SUCCESS;
    }
}

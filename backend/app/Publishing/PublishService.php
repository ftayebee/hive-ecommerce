<?php

namespace App\Publishing;

use App\Events\DeploymentFinished;
use App\Models\Deployment;
use App\Models\User;
use Closure;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

/**
 * One site build at a time; a publish while one is in flight queues exactly one follow-up.
 * Decisions are taken under a cache lock plus a DB transaction; the GitHub call is made
 * after the lock is released (the deployment is already claimed via dispatched_at).
 */
class PublishService implements PublishesSite
{
    public function __construct(private GitHubDispatcher $github) {}

    public function request(?User $by, string $reason): ?Deployment
    {
        [$deployment, $send] = $this->locked(function () use ($by, $reason) {
            // (1) an undispatched queued deployment already covers this request
            $waiting = Deployment::where('status', 'queued')->whereNull('dispatched_at')->orderBy('id')->lockForUpdate()->first();
            if ($waiting) {
                return [$waiting, false];
            }

            // (2) a build is in flight: queue one undispatched follow-up
            if ($this->inFlight()) {
                return [Deployment::create(['reason' => $reason, 'user_id' => $by?->id]), false];
            }

            // (3) nothing in flight: create, claim and dispatch at once
            return [Deployment::create(['reason' => $reason, 'user_id' => $by?->id, 'dispatched_at' => now()]), true];
        });

        if ($send) {
            $this->send($deployment);
        }

        return $deployment->refresh();
    }

    /** After a deployment finishes: notify, then dispatch the waiting follow-up if any. */
    public function onFinished(Deployment $d): void
    {
        DeploymentFinished::dispatch($d);

        $next = $this->locked(function () {
            if ($this->inFlight()) {
                return null;
            }
            $next = Deployment::where('status', 'queued')->whereNull('dispatched_at')->orderBy('id')->lockForUpdate()->first();
            $next?->forceFill(['dispatched_at' => now()])->save();

            return $next;
        });

        if ($next) {
            $this->send($next);
        }
    }

    /**
     * Apply a status reported by the build. Only forward transitions; anything else is ignored.
     *
     * @return bool whether the status changed
     */
    public function applyStatus(Deployment $d, string $status, ?string $runUrl, ?string $message): bool
    {
        $finished = false;
        $changed = $this->locked(function () use ($d, $status, $runUrl, $message, &$finished) {
            $row = Deployment::whereKey($d->id)->lockForUpdate()->first();
            if (! $row || $row->dispatched_at === null || $row->isFinished()
                || Deployment::RANK[$status] <= Deployment::RANK[$row->status]) {
                return false;
            }

            $row->status = $status;
            if ($runUrl !== null) {
                $row->run_url = $runUrl;
            }
            if ($message !== null) {
                $row->message = $message;
            }
            if ($status === 'running') {
                $row->started_at = now();
            } else {
                $row->finished_at = now();
                $finished = true;
            }
            $row->save();

            return true;
        });

        if ($finished) {
            $this->onFinished($d->refresh());
        }

        return $changed;
    }

    /** Fail builds that have been silent for $minutes; returns how many were expired. */
    public function expireSilent(int $minutes = 30): int
    {
        $cutoff = now()->subMinutes($minutes);
        $expired = 0;

        $candidates = Deployment::whereNotNull('dispatched_at')->whereIn('status', ['queued', 'running'])->orderBy('id')->get();
        foreach ($candidates as $d) {
            $lastHeard = $d->started_at ?? $d->dispatched_at;
            if ($lastHeard->gte($cutoff)) {
                continue;
            }

            $done = $this->locked(function () use ($d) {
                $row = Deployment::whereKey($d->id)->lockForUpdate()->first();
                if (! $row || $row->isFinished()) {
                    return false;
                }
                $row->forceFill(['status' => 'failed', 'message' => 'No status from the build for 30 minutes.', 'finished_at' => now()])->save();

                return true;
            });

            if ($done) {
                $expired++;
                $this->onFinished($d->refresh());
            }
        }

        return $expired;
    }

    private function send(Deployment $d): void
    {
        $this->github->dispatch($d);
        if ($d->status === 'failed') {
            $this->onFinished($d);
        }
    }

    private function inFlight(): bool
    {
        return Deployment::whereNotNull('dispatched_at')->whereIn('status', ['queued', 'running'])->exists();
    }

    private function locked(Closure $fn): mixed
    {
        return Cache::lock('hive:publish', 30)->block(10, fn () => DB::transaction($fn));
    }
}

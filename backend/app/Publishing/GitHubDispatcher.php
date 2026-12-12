<?php

namespace App\Publishing;

use App\Models\Deployment;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Throwable;

/** Starts the site-publish workflow. Never throws; a refusal marks the deployment failed. */
class GitHubDispatcher
{
    public function dispatch(Deployment $d): void
    {
        $token = (string) config('hive.github.token');
        if ($token === '') {
            $this->fail($d, 'GitHub token is not configured, so the build could not be started.');

            return;
        }

        $repo = (string) config('hive.github.repo');
        $workflow = (string) config('hive.github.workflow');

        try {
            $response = Http::withToken($token)
                ->acceptJson()
                ->withHeaders(['X-GitHub-Api-Version' => '2022-11-28'])
                ->timeout(15)
                ->post("https://api.github.com/repos/{$repo}/actions/workflows/{$workflow}/dispatches", [
                    'ref' => (string) config('hive.github.ref'),
                    'inputs' => ['deployment_id' => (string) $d->id],
                ]);
        } catch (Throwable $e) {
            // Exception text may carry request details; log the class only.
            Log::warning('GitHub dispatch failed', ['deployment' => $d->id, 'exception' => $e::class]);
            $this->fail($d, 'Could not reach GitHub to start the build.');

            return;
        }

        if (! $response->successful()) {
            $detail = $response->json('message');
            $message = 'GitHub refused the build dispatch (HTTP '.$response->status().')'
                .(is_string($detail) && $detail !== '' ? ': '.Str::limit($detail, 300) : '.');
            $this->fail($d, str_replace($token, '••••', $message));
        }
    }

    private function fail(Deployment $d, string $message): void
    {
        $d->forceFill(['status' => 'failed', 'message' => $message, 'finished_at' => now()])->save();
    }
}

<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\SubmissionResource;
use App\Models\Deployment;
use App\Models\Form;
use App\Models\Submission;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $now = now();
        $weekStart = $now->copy()->startOfWeek(); // ISO week: Monday, app timezone
        $dayStart = $now->copy()->subDays(29)->startOfDay();

        $counts = Submission::where('created_at', '>=', $dayStart)->get(['created_at'])
            ->countBy(fn ($s) => $s->created_at->format('Y-m-d'));

        $daily = [];
        for ($d = $dayStart->copy(); $d->lte($now); $d->addDay()) {
            $key = $d->format('Y-m-d');
            $daily[] = ['date' => $key, 'count' => $counts[$key] ?? 0];
        }

        return response()->json([
            'leads' => [
                'thisWeek' => Submission::where('created_at', '>=', $weekStart)->count(),
                'lastWeek' => Submission::where('created_at', '>=', $weekStart->copy()->subWeek())
                    ->where('created_at', '<', $weekStart)->count(),
                'daily' => $daily,
            ],
            'latestSubmissions' => Submission::orderByDesc('created_at')->orderByDesc('id')->limit(5)->get()
                ->map(fn (Submission $s) => SubmissionResource::toRow($s))->all(),
            'pendingDrafts' => Form::withDrafts()->count(),
            'lastDeployment' => Deployment::orderByDesc('id')->first()?->toApiArray(),
        ]);
    }
}

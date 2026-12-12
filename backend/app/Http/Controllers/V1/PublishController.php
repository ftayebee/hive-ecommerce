<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Publishing\PublishService;
use App\Support\Activity;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** "Rebuild site" (admin only): rebuild from current published versions, no draft is published. */
class PublishController extends Controller
{
    public function __invoke(Request $request, PublishService $publisher): JsonResponse
    {
        $data = $request->validate(['reason' => ['nullable', 'string', 'max:200']]);
        $reason = trim((string) ($data['reason'] ?? '')) ?: 'Manual rebuild';

        $deployment = $publisher->request($request->user(), $reason);
        if ($deployment === null) {
            return response()->json(['message' => 'The site rebuild could not be queued right now; it will retry automatically.'], 503);
        }
        Activity::log('site_rebuild_requested', $deployment, 'Requested a site rebuild: '.$reason, $request->user());

        return response()->json($deployment->toApiArray(), 202);
    }
}

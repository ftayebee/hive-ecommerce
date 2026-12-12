<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ActivityController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $f = $request->validate([
            'user' => ['sometimes', 'integer', 'min:1'],
            'action' => ['sometimes', 'string', 'max:100'],
        ]);

        $page = ActivityLog::query()->with('user:id,name')
            ->when(isset($f['user']), fn ($q) => $q->where('user_id', $f['user']))
            ->when(isset($f['action']), fn ($q) => $q->where('action', $f['action']))
            ->orderByDesc('id')
            ->paginate(50)
            ->through(fn (ActivityLog $a) => [
                'id' => $a->id,
                'action' => $a->action,
                'summary' => $a->summary,
                'subjectType' => $a->subject_type,
                'subjectId' => $a->subject_id,
                'createdAt' => $a->created_at?->toIso8601String(),
                'user' => $a->user ? ['id' => $a->user->id, 'name' => $a->user->name] : null,
            ]);

        return response()->json($page);
    }
}

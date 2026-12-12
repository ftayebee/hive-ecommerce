<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Models\Form;
use Illuminate\Http\JsonResponse;

/** Pending drafts: every item with unpublished changes (forms only in phase 1). */
class DraftsController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $forms = Form::withDrafts()->with('draftUpdatedBy:id,name')->orderByDesc('draft_updated_at')->orderBy('key')->get();

        return response()->json($forms->map(fn (Form $f) => [
            'type' => 'form',
            'key' => $f->key,
            'title' => $f->draft_data['title'] ?? $f->key,
            'draftUpdatedAt' => $f->draft_updated_at?->toIso8601String(),
            'draftUpdatedBy' => $f->draftUpdatedBy?->name,
        ])->all());
    }
}

<?php

namespace App\Http\Resources;

use App\Models\Form;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Form */
class FormResource extends JsonResource
{
    public static $wrap = null;

    public static function summary(Form $form): array
    {
        $form->loadMissing('draftUpdatedBy');

        return [
            'key' => $form->key,
            'title' => $form->editable()['title'] ?? $form->key,
            'builtIn' => $form->built_in,
            'hasDraft' => $form->hasDraft(),
            'publishedAt' => $form->published_at?->toIso8601String(),
            'updatedBy' => $form->draftUpdatedBy?->name,
        ];
    }

    public function toArray(Request $request): array
    {
        return [
            'key' => $this->key,
            'builtIn' => $this->built_in,
            'published' => $this->published_data,
            'draft' => $this->draft_data,
            'publishedVersion' => $this->published_version,
            'publishedAt' => $this->published_at?->toIso8601String(),
            'revisions' => $this->revisions()->with('user:id,name')->limit(50)->get()->map(fn ($r) => [
                'id' => $r->id,
                'version' => $r->version,
                'createdAt' => $r->created_at?->toIso8601String(),
                'user' => $r->user?->name,
            ])->all(),
        ];
    }
}

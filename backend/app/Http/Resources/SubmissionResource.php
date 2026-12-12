<?php

namespace App\Http\Resources;

use App\Models\Form;
use App\Models\Submission;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/** @mixin Submission */
class SubmissionResource extends JsonResource
{
    public static $wrap = null;

    public static function toRow(Submission $s): array
    {
        return [
            'id' => $s->id,
            'form' => $s->form_key,
            'status' => $s->status,
            'notes' => $s->notes,
            'page' => $s->page,
            'data' => $s->data,
            'formVersion' => $s->form_version,
            'createdAt' => $s->created_at?->toIso8601String(),
        ];
    }

    public function toArray(Request $request): array
    {
        return self::toRow($this->resource);
    }

    /** field name => label from the form's published (else draft) config; empty for unknown forms. */
    public static function labels(string $formKey): array
    {
        $form = Form::where('key', $formKey)->first();
        $config = $form?->published_data ?? $form?->draft_data ?? [];

        $labels = [];
        foreach ($config['fields'] ?? [] as $field) {
            if (isset($field['name'])) {
                $labels[$field['name']] = $field['label'] ?? $field['name'];
            }
        }

        return $labels;
    }
}

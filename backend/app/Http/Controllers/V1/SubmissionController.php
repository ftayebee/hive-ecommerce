<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\SubmissionResource;
use App\Models\Submission;
use App\Support\Activity;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class SubmissionController extends Controller
{
    private const SEARCH_FIELDS = ['name', 'email', 'company', 'message'];

    public function index(Request $request): JsonResponse
    {
        $page = $this->filtered($request)->orderByDesc('created_at')->orderByDesc('id')->paginate(25);

        return response()->json([
            'data' => $page->getCollection()->map(fn (Submission $s) => SubmissionResource::toRow($s))->all(),
            'meta' => [
                'current_page' => $page->currentPage(),
                'last_page' => $page->lastPage(),
                'per_page' => $page->perPage(),
                'total' => $page->total(),
            ],
        ]);
    }

    public function show(Submission $submission): JsonResponse
    {
        return response()->json(['data' => SubmissionResource::toRow($submission) + [
            'fieldLabels' => (object) SubmissionResource::labels($submission->form_key),
        ]]);
    }

    public function update(Request $request, Submission $submission): JsonResponse
    {
        $in = $request->validate([
            'status' => ['sometimes', Rule::in(Submission::STATUSES)],
            'notes' => ['sometimes', 'nullable', 'string', 'max:5000'],
        ]);

        $old = $submission->status;
        $submission->fill($in)->save();

        if (isset($in['status']) && $in['status'] !== $old) {
            Activity::log('submission.status', $submission, "Submission #{$submission->id} status {$old} to {$in['status']}");
        }

        return response()->json(['data' => SubmissionResource::toRow($submission) + [
            'fieldLabels' => (object) SubmissionResource::labels($submission->form_key),
        ]]);
    }

    public function destroy(Submission $submission): JsonResponse
    {
        Activity::log('submission.deleted', $submission, "Submission #{$submission->id} ({$submission->form_key}) deleted");
        $submission->delete();

        return response()->json(['ok' => true]);
    }

    public function export(Request $request): StreamedResponse
    {
        $query = $this->filtered($request)->orderByDesc('created_at')->orderByDesc('id');

        // First pass: union of field names seen in the filtered rows.
        $fields = [];
        (clone $query)->reorder()->select(['id', 'data'])->lazyById(500)->each(function (Submission $s) use (&$fields) {
            foreach (array_keys($s->data ?? []) as $k) {
                $fields[$k] = true;
            }
        });
        $fields = array_keys($fields);

        return response()->streamDownload(function () use ($query, $fields) {
            $out = fopen('php://output', 'w');
            fputcsv($out, array_map([$this, 'cell'], array_merge(['id', 'form', 'status', 'created_at', 'page'], $fields)), ',', '"', '');
            foreach ($query->lazy(500) as $s) {
                $row = [$s->id, $s->form_key, $s->status, $s->created_at?->toIso8601String(), $s->page];
                foreach ($fields as $f) {
                    $row[] = $s->data[$f] ?? '';
                }
                fputcsv($out, array_map([$this, 'cell'], $row), ',', '"', '');
            }
            fclose($out);
        }, 'submissions-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }

    /** Flatten to text and neutralise spreadsheet formulas (CSV injection). */
    private function cell(mixed $v): string
    {
        if (is_array($v)) {
            $v = implode(', ', array_map(fn ($x) => is_scalar($x) ? (string) $x : json_encode($x), $v));
        } elseif (is_bool($v)) {
            $v = $v ? 'true' : 'false';
        } else {
            $v = (string) ($v ?? '');
        }

        return $v !== '' && str_contains("=+-@\t\r", $v[0]) ? "'".$v : $v;
    }

    private function filtered(Request $request): Builder
    {
        $q = Submission::query();

        if ($form = $request->query('form')) {
            $q->where('form_key', (string) $form);
        }
        if ($status = $request->query('status')) {
            $q->where('status', (string) $status);
        }
        if ($from = $this->date($request->query('from'))) {
            $q->where('created_at', '>=', $from->startOfDay());
        }
        if ($to = $this->date($request->query('to'))) {
            $q->where('created_at', '<=', $to->endOfDay());
        }
        if (is_string($term = $request->query('q')) && $term !== '') {
            $like = '%'.mb_strtolower(str_replace(['!', '%', '_'], ['!!', '!%', '!_'], $term)).'%';
            $mysql = DB::connection()->getDriverName() === 'mysql';
            $q->where(function (Builder $w) use ($like, $mysql) {
                foreach (self::SEARCH_FIELDS as $field) {
                    $expr = $mysql ? "LOWER(JSON_UNQUOTE(JSON_EXTRACT(data, '$.{$field}')))" : "LOWER(json_extract(data, '$.{$field}'))";
                    $w->orWhereRaw("{$expr} LIKE ? ESCAPE '!'", [$like]);
                }
            });
        }

        return $q;
    }

    private function date(mixed $v): ?\Illuminate\Support\Carbon
    {
        try {
            return is_string($v) && $v !== '' ? \Illuminate\Support\Carbon::parse($v) : null;
        } catch (\Throwable) {
            return null;
        }
    }
}

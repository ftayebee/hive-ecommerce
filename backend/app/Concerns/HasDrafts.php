<?php

namespace App\Concerns;

use App\Models\Revision;
use App\Models\User;
use App\Support\Activity;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Support\Facades\DB;

/**
 * Draft/publish/revision behaviour. The model table needs: draft_data json null,
 * published_data json null, published_version unsigned int default 0,
 * published_at timestamp null, draft_updated_by fk null, draft_updated_at timestamp null.
 */
trait HasDrafts
{
    public function initializeHasDrafts(): void
    {
        $this->mergeCasts([
            'draft_data' => 'array',
            'published_data' => 'array',
            'published_version' => 'integer',
            'published_at' => 'datetime',
            'draft_updated_at' => 'datetime',
        ]);
    }

    public function revisions(): MorphMany
    {
        return $this->morphMany(Revision::class, 'revisionable')->orderByDesc('version')->orderByDesc('id');
    }

    public function hasDraft(): bool
    {
        return $this->draft_data !== null;
    }

    public function editable(): array
    {
        return $this->draft_data ?? $this->published_data ?? [];
    }

    public function scopeWithDrafts(Builder $q): Builder
    {
        return $q->whereNotNull('draft_data');
    }

    public function saveDraft(array $data, User $by): void
    {
        $this->forceFill([
            'draft_data' => $data,
            'draft_updated_by' => $by->getKey(),
            'draft_updated_at' => now(),
        ])->save();

        Activity::log('draft_saved', $this, 'Saved draft of '.$this->draftLabel(), $by);
    }

    public function publish(User $by): void
    {
        if (! $this->hasDraft()) {
            return;
        }

        DB::transaction(function () use ($by) {
            if ($this->published_data !== null) {
                $this->revisions()->create([
                    'version' => (int) $this->published_version,
                    'data' => $this->published_data,
                    'user_id' => $by->getKey(),
                ]);
            }

            $this->forceFill([
                'published_data' => $this->draft_data,
                'published_version' => (int) $this->published_version + 1,
                'published_at' => now(),
                'draft_data' => null,
                'draft_updated_by' => null,
                'draft_updated_at' => null,
            ])->save();
        });

        Activity::log('published', $this, 'Published '.$this->draftLabel().' v'.$this->published_version, $by);
    }

    public function discardDraft(User $by): void
    {
        if (! $this->hasDraft()) {
            return;
        }

        $this->forceFill([
            'draft_data' => null,
            'draft_updated_by' => null,
            'draft_updated_at' => null,
        ])->save();

        Activity::log('draft_discarded', $this, 'Discarded draft of '.$this->draftLabel(), $by);
    }

    public function restoreRevision(Revision $r, User $by): void
    {
        $this->forceFill([
            'draft_data' => $r->data,
            'draft_updated_by' => $by->getKey(),
            'draft_updated_at' => now(),
        ])->save();

        Activity::log('revision_restored', $this, 'Restored v'.$r->version.' of '.$this->draftLabel().' into draft', $by);
    }

    public function publishedConfigForVersion(int $version, int $lookback = 10): ?array
    {
        if ($version === (int) $this->published_version) {
            return $this->published_data;
        }

        $rev = $this->revisions()->limit($lookback)->get()->firstWhere('version', $version);

        return $rev?->data;
    }

    protected function draftLabel(): string
    {
        return class_basename($this).' #'.$this->getKey();
    }
}

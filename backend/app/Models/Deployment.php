<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Deployment extends Model
{
    public const STATUSES = ['queued', 'running', 'success', 'failed'];

    /** Order used to allow only forward transitions. */
    public const RANK = ['queued' => 0, 'running' => 1, 'success' => 2, 'failed' => 2];

    protected $guarded = [];

    protected $attributes = ['status' => 'queued'];

    protected function casts(): array
    {
        return [
            'dispatched_at' => 'datetime',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function isFinished(): bool
    {
        return in_array($this->status, ['success', 'failed'], true);
    }

    /** Read by NotifyDeployment (duck-typed): the failure message, if any. */
    public function getErrorAttribute(): ?string
    {
        return $this->status === 'failed' ? $this->message : null;
    }

    public function toApiArray(): array
    {
        $this->loadMissing('user:id,name');

        return [
            'id' => $this->id,
            'status' => $this->status,
            'reason' => $this->reason,
            'user' => $this->user?->name,
            'runUrl' => $this->run_url,
            'message' => $this->message,
            'createdAt' => $this->created_at?->toIso8601String(),
            'dispatchedAt' => $this->dispatched_at?->toIso8601String(),
            'startedAt' => $this->started_at?->toIso8601String(),
            'finishedAt' => $this->finished_at?->toIso8601String(),
        ];
    }
}

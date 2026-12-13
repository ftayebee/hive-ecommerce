<?php

namespace App\Models;

use App\Concerns\HasDrafts;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Form extends Model
{
    use HasDrafts;

    protected $guarded = [];

    protected function casts(): array
    {
        return ['built_in' => 'boolean'];
    }

    public function getRouteKeyName(): string
    {
        return 'key';
    }

    public function draftUpdatedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'draft_updated_by');
    }

    protected function draftLabel(): string
    {
        return 'form '.$this->key;
    }
}

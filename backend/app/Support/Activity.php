<?php

namespace App\Support;

use App\Models\ActivityLog;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Activity
{
    public static function log(string $action, ?Model $subject, string $summary, ?User $by = null): void
    {
        $by ??= auth()->user();

        ActivityLog::create([
            'user_id' => $by?->getKey(),
            'action' => $action,
            'subject_type' => $subject?->getMorphClass(),
            'subject_id' => $subject?->getKey(),
            'summary' => Str::limit($summary, 500, ''),
        ]);
    }
}

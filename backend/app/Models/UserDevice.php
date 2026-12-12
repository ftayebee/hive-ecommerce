<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['user_id', 'token', 'ip', 'user_agent', 'last_used_at'])]
class UserDevice extends Model
{
    protected function casts(): array
    {
        return ['last_used_at' => 'datetime'];
    }
}

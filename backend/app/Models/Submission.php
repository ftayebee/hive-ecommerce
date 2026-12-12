<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Submission extends Model
{
    public const STATUSES = ['new', 'contacted', 'qualified', 'closed', 'spam'];

    protected $guarded = [];

    protected function casts(): array
    {
        return ['data' => 'array'];
    }
}

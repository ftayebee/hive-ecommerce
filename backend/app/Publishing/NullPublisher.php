<?php

namespace App\Publishing;

use App\Models\User;

/** Default binding until the real publish pipeline (Task 8) replaces it. */
class NullPublisher implements PublishesSite
{
    public function request(?User $by, string $reason): ?object
    {
        return null;
    }
}

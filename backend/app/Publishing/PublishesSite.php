<?php

namespace App\Publishing;

use App\Models\User;

interface PublishesSite
{
    /**
     * Ask for a site rebuild. Declared `?object` so it autoloads before the Deployment model exists (Task 8).
     *
     * @return \App\Models\Deployment|null
     */
    public function request(?User $by, string $reason): ?object;
}

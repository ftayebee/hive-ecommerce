<?php

namespace App\Publishing;

use App\Models\User;

interface PublishesSite
{
    /**
     * Ask for a site rebuild. Declared `?object` so test doubles need not build a Deployment;
     * PublishService narrows the return type to ?Deployment.
     *
     * @return \App\Models\Deployment|null
     */
    public function request(?User $by, string $reason): ?object;
}

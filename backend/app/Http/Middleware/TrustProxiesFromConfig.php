<?php

namespace App\Http\Middleware;

use Illuminate\Http\Middleware\TrustProxies;

/** Trusted proxies from config('hive.trusted_proxies') so it survives `config:cache`. */
class TrustProxiesFromConfig extends TrustProxies
{
    protected function proxies()
    {
        $value = trim((string) config('hive.trusted_proxies', ''));
        if ($value === '') {
            return null;
        }

        return $value === '*' ? '*' : array_values(array_filter(array_map('trim', explode(',', $value))));
    }
}

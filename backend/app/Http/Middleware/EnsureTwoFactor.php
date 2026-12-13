<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class EnsureTwoFactor
{
    public function handle(Request $request, Closure $next)
    {
        $user = $request->user();
        if (! $user || $request->is('v1/me/two-factor', 'v1/me/two-factor/*', 'v1/auth/*')) {
            return $next($request);
        }

        if ($user->hasTwoFactorEnabled()) {
            $passed = $request->hasSession() && $request->session()->get('two_factor_passed') === true;
            if (! $passed) {
                return response()->json(['message' => 'two_factor_required'], 403);
            }
        } elseif ($user->isAdmin()) {
            return response()->json(['message' => 'two_factor_setup_required'], 403);
        }

        return $next($request);
    }
}

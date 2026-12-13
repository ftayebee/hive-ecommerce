<?php

use App\Http\Middleware\EnsureActive;
use App\Http\Middleware\EnsureRole;
use App\Http\Middleware\EnsureTwoFactor;
use App\Http\Middleware\TrustProxiesFromConfig;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        apiPrefix: '',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->replace(\Illuminate\Http\Middleware\TrustProxies::class, TrustProxiesFromConfig::class);
        $middleware->statefulApi();
        // During a backend deploy (artisan down) visitors' leads, the site build's export
        // and its status callback must still get through.
        $middleware->preventRequestsDuringMaintenance(except: [
            'v1/forms/*/submit',
            'v1/export',
            'v1/deployments/*/status',
        ]);
        $middleware->alias([
            'two-factor' => EnsureTwoFactor::class,
            'role' => EnsureRole::class,
            'active' => EnsureActive::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('v1/*') || $request->expectsJson(),
        );
    })->create();

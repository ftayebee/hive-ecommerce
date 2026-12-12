<?php

use App\Http\Controllers\V1\AuthController;
use App\Http\Controllers\V1\TwoFactorController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => response()->json(['ok' => true]));

    Route::prefix('auth')->group(function () {
        Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:login');
        Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])->middleware('throttle:5,1');
        Route::post('/reset-password', [AuthController::class, 'resetPassword'])->middleware('throttle:5,1');

        Route::middleware(['auth:sanctum', 'active'])->group(function () {
            Route::post('/logout', [AuthController::class, 'logout']);
            Route::get('/me', [AuthController::class, 'me']);
            Route::post('/two-factor', [TwoFactorController::class, 'verify'])->middleware('throttle:10,1');
        });
    });

    Route::middleware(['auth:sanctum', 'active'])->prefix('me/two-factor')->group(function () {
        Route::post('/', [TwoFactorController::class, 'setup']);
        Route::post('/confirm', [TwoFactorController::class, 'confirm'])->middleware('throttle:10,1');
        Route::delete('/', [TwoFactorController::class, 'disable']);
    });
});

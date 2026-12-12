<?php

use App\Http\Controllers\V1\AuthController;
use App\Http\Controllers\V1\DashboardController;
use App\Http\Controllers\V1\FormController;
use App\Http\Controllers\V1\NotificationChannelController;
use App\Http\Controllers\V1\SubmissionController;
use App\Http\Controllers\V1\SubmitController;
use App\Http\Controllers\V1\TwoFactorController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => response()->json(['ok' => true]));

    Route::post('/forms/{key}/submit', SubmitController::class);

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

    Route::middleware(['auth:sanctum', 'active', 'two-factor'])->group(function () {
        Route::get('/forms', [FormController::class, 'index']);
        Route::post('/forms', [FormController::class, 'store']);
        Route::get('/forms/{form}', [FormController::class, 'show']);
        Route::put('/forms/{form}/draft', [FormController::class, 'saveDraft']);
        Route::delete('/forms/{form}/draft', [FormController::class, 'discardDraft']);
        Route::post('/forms/{form}/publish', [FormController::class, 'publish']);
        Route::post('/forms/{form}/revisions/{revision}/restore', [FormController::class, 'restore']);
        Route::delete('/forms/{form}', [FormController::class, 'destroy']);

        Route::get('/submissions', [SubmissionController::class, 'index']);
        Route::get('/submissions/export.csv', [SubmissionController::class, 'export']);
        Route::get('/submissions/{submission}', [SubmissionController::class, 'show'])->whereNumber('submission');
        Route::patch('/submissions/{submission}', [SubmissionController::class, 'update'])->whereNumber('submission');
        Route::delete('/submissions/{submission}', [SubmissionController::class, 'destroy'])->whereNumber('submission');

        Route::get('/dashboard', DashboardController::class);

        Route::middleware('role:admin')->group(function () {
            Route::get('/notification-channels', [NotificationChannelController::class, 'index']);
            Route::post('/notification-channels', [NotificationChannelController::class, 'store']);
            Route::patch('/notification-channels/{channel}', [NotificationChannelController::class, 'update'])->whereNumber('channel');
            Route::delete('/notification-channels/{channel}', [NotificationChannelController::class, 'destroy'])->whereNumber('channel');
            Route::post('/notification-channels/{channel}/test', [NotificationChannelController::class, 'test'])->whereNumber('channel');
        });
    });
});

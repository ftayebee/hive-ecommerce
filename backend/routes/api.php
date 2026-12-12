<?php

use App\Http\Controllers\V1\ActivityController;
use App\Http\Controllers\V1\AuthController;
use App\Http\Controllers\V1\DashboardController;
use App\Http\Controllers\V1\DeploymentController;
use App\Http\Controllers\V1\DraftsController;
use App\Http\Controllers\V1\ExportController;
use App\Http\Controllers\V1\FormController;
use App\Http\Controllers\V1\NotificationChannelController;
use App\Http\Controllers\V1\PublishController;
use App\Http\Controllers\V1\SessionController;
use App\Http\Controllers\V1\SubmissionController;
use App\Http\Controllers\V1\SubmitController;
use App\Http\Controllers\V1\TwoFactorController;
use App\Http\Controllers\V1\UserController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/health', fn () => response()->json(['ok' => true]));

    Route::post('/forms/{key}/submit', SubmitController::class);

    // Machine endpoints (no session): build export (bearer token) and build status callback (HMAC).
    Route::get('/export', ExportController::class)->middleware('throttle:30,1');
    Route::post('/deployments/{deployment}/status', [DeploymentController::class, 'status'])
        ->whereNumber('deployment')->middleware('throttle:60,1');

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

        Route::get('/me/sessions', [SessionController::class, 'index']);
        Route::delete('/me/sessions/{id}', [SessionController::class, 'destroy']);
        Route::put('/me/password', [SessionController::class, 'password'])->middleware('throttle:5,1');

        Route::get('/dashboard', DashboardController::class);
        Route::get('/drafts', DraftsController::class);

        Route::get('/deployments', [DeploymentController::class, 'index']);
        Route::get('/deployments/current', [DeploymentController::class, 'current']);

        Route::middleware('role:admin')->group(function () {
            Route::get('/users', [UserController::class, 'index']);
            Route::post('/users', [UserController::class, 'store']);
            Route::patch('/users/{user}', [UserController::class, 'update'])->whereNumber('user');
            Route::delete('/users/{user}', [UserController::class, 'destroy'])->whereNumber('user');
            Route::get('/activity', ActivityController::class);

            Route::post('/publish', PublishController::class);

            Route::get('/notification-channels', [NotificationChannelController::class, 'index']);
            Route::post('/notification-channels', [NotificationChannelController::class, 'store']);
            Route::patch('/notification-channels/{channel}', [NotificationChannelController::class, 'update'])->whereNumber('channel');
            Route::delete('/notification-channels/{channel}', [NotificationChannelController::class, 'destroy'])->whereNumber('channel');
            Route::post('/notification-channels/{channel}/test', [NotificationChannelController::class, 'test'])->whereNumber('channel');
        });
    });
});

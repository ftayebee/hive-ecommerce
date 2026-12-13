<?php

namespace App\Providers;

use App\Events\DeploymentFinished;
use App\Listeners\NotifyDeployment;
use App\Publishing\PublishesSite;
use App\Publishing\PublishService;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(PublishesSite::class, PublishService::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // NotifyDeployment is duck-typed (handle(object)), so it is not auto-discovered.
        Event::listen(DeploymentFinished::class, NotifyDeployment::class);

        ResetPassword::createUrlUsing(fn ($user, string $token) => rtrim(config('hive.admin_url'), '/')
            .'/reset-password?token='.$token.'&email='.urlencode($user->getEmailForPasswordReset()));

        RateLimiter::for('login', fn (Request $request) => Limit::perMinute(5)
            ->by(mb_strtolower((string) $request->input('email')).'|'.$request->ip()));
    }
}

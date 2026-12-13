<?php

namespace App\Http\Controllers\V1;

use App\Events\NewDeviceLogin;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cookie;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password as PasswordRule;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'string'],
            'password' => ['required', 'string'],
            'remember' => ['sometimes', 'boolean'],
        ]);

        $user = User::where('email', $data['email'])->first();
        if (! $user || $user->deactivated_at || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages(['email' => ['These credentials do not match our records.']]);
        }

        Auth::guard('web')->login($user, (bool) ($data['remember'] ?? false));
        $request->session()->regenerate();
        $request->session()->put('two_factor_passed', false);

        $this->trackDevice($request, $user);

        return response()->json([
            'user' => $user->toApiArray(),
            'twoFactorRequired' => $user->hasTwoFactorEnabled(),
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        if ($request->hasSession()) {
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }

        return response()->json(['ok' => true]);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json($request->user()->toApiArray() + [
            // Lets the admin send a pending-2FA session to /two-factor on reload, before any shell renders.
            'twoFactorPassed' => session('two_factor_passed') === true,
        ]);
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $data = $request->validate(['email' => ['required', 'email']]);
        Password::sendResetLink($data);

        return response()->json(['ok' => true]);
    }

    public function resetPassword(Request $request): JsonResponse
    {
        $request->validate([
            'token' => ['required', 'string'],
            'email' => ['required', 'email'],
            'password' => ['required', 'confirmed', PasswordRule::min(12)],
        ]);

        $status = Password::reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function (User $user, string $password) {
                $user->forceFill(['password' => $password, 'remember_token' => Str::random(60)])->save();
                // A reset may follow a compromise: end every session and API token of this user.
                $user->tokens()->delete();
                DB::table('sessions')->where('user_id', $user->getKey())->delete();
                event(new PasswordReset($user));
            },
        );

        if ($status !== Password::PASSWORD_RESET) {
            throw ValidationException::withMessages(['email' => [__($status)]]);
        }

        return response()->json(['ok' => true]);
    }

    private function trackDevice(Request $request, User $user): void
    {
        $token = (string) $request->cookie('hive_device');
        $known = $token !== '' && $user->devices()->where('token', $token)->exists();

        if ($known) {
            $user->devices()->where('token', $token)->update(['last_used_at' => now()]);

            return;
        }

        $token = Str::random(40);
        $user->devices()->create([
            'token' => $token,
            'ip' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 500, ''),
            'last_used_at' => now(),
        ]);
        Cookie::queue(Cookie::make('hive_device', $token, 60 * 24 * 365 * 5, '/', null, null, true));
        event(new NewDeviceLogin($user, (string) $request->ip(), (string) $request->userAgent()));
    }
}

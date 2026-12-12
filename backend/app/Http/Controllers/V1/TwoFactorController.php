<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use BaconQrCode\Renderer\Image\SvgImageBackEnd;
use BaconQrCode\Renderer\ImageRenderer;
use BaconQrCode\Renderer\RendererStyle\RendererStyle;
use BaconQrCode\Writer;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use PragmaRX\Google2FA\Google2FA;

class TwoFactorController extends Controller
{
    public function __construct(private Google2FA $google2fa) {}

    /** Verify a code during login. */
    public function verify(Request $request): JsonResponse
    {
        $user = $request->user();
        $data = $request->validate(['code' => ['required', 'string']]);

        if (! $user->hasTwoFactorEnabled() || ! $this->valid($user->two_factor_secret, $data['code'])) {
            throw ValidationException::withMessages(['code' => ['The code is invalid.']]);
        }

        $request->session()->put('two_factor_passed', true);

        return response()->json(['user' => $user->toApiArray()]);
    }

    public function setup(Request $request): JsonResponse
    {
        $user = $request->user();
        if ($user->hasTwoFactorEnabled()) {
            throw ValidationException::withMessages(['code' => ['Two-factor authentication is already enabled.']]);
        }

        $secret = $this->google2fa->generateSecretKey();
        $user->forceFill(['two_factor_secret' => $secret])->save();

        $url = $this->google2fa->getQRCodeUrl(config('app.name', 'Hive'), $user->email, $secret);
        $writer = new Writer(new ImageRenderer(new RendererStyle(192, 1), new SvgImageBackEnd));

        return response()->json([
            'secret' => $secret,
            'otpauthUrl' => $url,
            'qrSvg' => $writer->writeString($url),
        ]);
    }

    public function confirm(Request $request): JsonResponse
    {
        $user = $request->user();
        $data = $request->validate(['code' => ['required', 'string']]);

        if (! $user->two_factor_secret || ! $this->valid($user->two_factor_secret, $data['code'])) {
            throw ValidationException::withMessages(['code' => ['The code is invalid.']]);
        }

        $user->forceFill(['two_factor_confirmed_at' => now()])->save();
        $request->session()->put('two_factor_passed', true);

        return response()->json(['user' => $user->toApiArray()]);
    }

    public function disable(Request $request): JsonResponse
    {
        $user = $request->user();
        $data = $request->validate(['password' => ['required', 'string']]);

        if ($user->isAdmin()) {
            throw ValidationException::withMessages(['password' => ['Administrators cannot disable two-factor authentication.']]);
        }
        if (! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages(['password' => ['The password is incorrect.']]);
        }

        $user->forceFill(['two_factor_secret' => null, 'two_factor_confirmed_at' => null])->save();

        return response()->json(['user' => $user->toApiArray()]);
    }

    private function valid(string $secret, string $code): bool
    {
        return (bool) $this->google2fa->verifyKey($secret, preg_replace('/\s+/', '', $code));
    }
}

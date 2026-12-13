<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Activity;
use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password as PasswordRule;
use Illuminate\Validation\ValidationException;

/** Works off the `sessions` table (database session driver). The payload column is never read. */
class SessionController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $current = $request->hasSession() ? $request->session()->getId() : null;

        $rows = DB::table('sessions')
            ->where('user_id', $request->user()->id)
            ->orderByDesc('last_activity')
            ->get(['id', 'ip_address', 'user_agent', 'last_activity'])
            ->map(fn ($s) => [
                'id' => $s->id,
                'ipAddress' => $s->ip_address,
                'userAgent' => $s->user_agent ? Str::limit($s->user_agent, 255, '') : null,
                'lastActivity' => CarbonImmutable::createFromTimestamp((int) $s->last_activity)->toIso8601String(),
                'current' => $s->id === $current,
            ])->all();

        return response()->json($rows);
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $me = $request->user();
        $row = DB::table('sessions')->where('id', $id)->first(['id', 'user_id']);

        // A session that is not yours looks like it does not exist, unless you are an admin.
        if (! $row || ((int) $row->user_id !== $me->id && ! $me->isAdmin())) {
            return response()->json(['message' => 'Session not found.'], 404);
        }
        if ($request->hasSession() && $row->id === $request->session()->getId()) {
            throw ValidationException::withMessages(['id' => ['This is your current session. Use sign out instead.']])->status(422);
        }

        DB::table('sessions')->where('id', $row->id)->delete();
        if ((int) $row->user_id !== $me->id) {
            $owner = User::find($row->user_id);
            Activity::log('session.revoked', $owner, 'Revoked a session of '.($owner?->email ?? 'a user'));
        }

        return response()->json(['ok' => true]);
    }

    public function password(Request $request): JsonResponse
    {
        $data = $request->validate([
            'current_password' => ['required', 'string'],
            'password' => ['required', 'string', 'confirmed', PasswordRule::min(12)],
        ]);

        $user = $request->user();
        if (! Hash::check($data['current_password'], $user->password)) {
            throw ValidationException::withMessages(['current_password' => ['The current password is incorrect.']]);
        }

        $user->forceFill(['password' => $data['password'], 'remember_token' => Str::random(60)])->save();

        $user->tokens()->delete();

        // Sign out every other device.
        $keep = $request->hasSession() ? $request->session()->getId() : '';
        DB::table('sessions')->where('user_id', $user->id)->where('id', '!=', $keep)->delete();
        Activity::log('user.password_changed', $user, 'Changed own password');

        return response()->json(['ok' => true]);
    }
}

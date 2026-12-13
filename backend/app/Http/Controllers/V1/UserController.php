<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Mail\Invitation;
use App\Models\User;
use App\Support\Activity;
use App\Support\AdminGuard;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Throwable;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            User::orderBy('name')->orderBy('id')->get()->map(fn (User $u) => $this->present($u))->all()
        );
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:190', Rule::unique('users', 'email')],
            'role' => ['required', Rule::in(User::ROLES)],
        ]);

        // The invitee sets their own password through the reset link; this one is random and never shown.
        $user = User::create($data + ['password' => Str::random(64)]);
        $user->forceFill(['email_verified_at' => now()])->save();

        $sent = true;
        try {
            $token = Password::broker()->createToken($user);
            $url = rtrim((string) config('hive.admin_url'), '/').'/reset-password?'
                .'token='.rawurlencode($token).'&email='.rawurlencode($user->email).'&invite=1';
            Mail::to($user->email)->send(new Invitation($user->name, $url));
        } catch (Throwable $e) {
            $sent = false;
            // Message only: the exception trace could carry the link.
            report(new \RuntimeException('Invitation mail failed: '.get_class($e)));
        }

        Activity::log('user.invited', $user, "Invited {$user->email} as {$user->role}");

        return response()->json($this->present($user) + ['invitationSent' => $sent], 201);
    }

    public function update(Request $request, User $user): JsonResponse
    {
        $data = $request->validate([
            'name' => ['sometimes', 'string', 'max:120'],
            'role' => ['sometimes', Rule::in(User::ROLES)],
        ]);

        DB::transaction(function () use ($request, $user, $data) {
            // Serialise role changes so two admins cannot demote each other at once.
            User::where('role', 'admin')->lockForUpdate()->get();
            $this->assertCallerStillAdmin($request);
            $user->refresh();

            $demoting = isset($data['role']) && $data['role'] !== 'admin' && $user->isAdmin();
            if ($demoting) {
                if ($user->is($request->user())) {
                    throw ValidationException::withMessages(['role' => ['You cannot demote yourself.']])->status(422);
                }
                if ($user->deactivated_at === null) {
                    AdminGuard::assertNotLastAdmin($user);
                }
            }

            $before = $user->role;
            $user->fill($data)->save();
            Activity::log('user.updated', $user, $before !== $user->role
                ? "Changed {$user->email} from {$before} to {$user->role}"
                : "Updated {$user->email}");
        });

        return response()->json($this->present($user->refresh()));
    }

    /** DELETE deactivates: the account is kept for the activity log, sessions end immediately. */
    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($user->is($request->user())) {
            throw ValidationException::withMessages(['user' => ['You cannot deactivate yourself.']])->status(422);
        }

        DB::transaction(function () use ($request, $user) {
            User::where('role', 'admin')->lockForUpdate()->get();
            $this->assertCallerStillAdmin($request);
            $user->refresh();
            if ($user->deactivated_at !== null) {
                return;
            }
            if ($user->isAdmin()) {
                AdminGuard::assertNotLastAdmin($user);
            }

            $user->deactivate();
            DB::table('sessions')->where('user_id', $user->id)->delete();
            $user->tokens()->delete();
            Activity::log('user.deactivated', $user, "Deactivated {$user->email}");
        });

        return response()->json($this->present($user->refresh()));
    }

    /** A concurrently committed demotion or deactivation of the caller must stop this action. */
    private function assertCallerStillAdmin(Request $request): void
    {
        $caller = User::find($request->user()->id);
        if (! $caller || ! $caller->isAdmin() || $caller->deactivated_at !== null) {
            abort(403, 'forbidden');
        }
    }

    private function present(User $u): array
    {
        return $u->toApiArray() + [
            'active' => $u->deactivated_at === null,
            'createdAt' => $u->created_at?->toIso8601String(),
        ];
    }
}

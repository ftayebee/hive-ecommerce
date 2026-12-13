<?php

namespace App\Http\Controllers\V1;

use App\Http\Controllers\Controller;
use App\Models\Deployment;
use App\Publishing\PublishService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class DeploymentController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Deployment::with('user:id,name')->orderByDesc('id')->limit(20)->get()
                ->map(fn (Deployment $d) => $d->toApiArray())->all()
        );
    }

    /** The in-flight (dispatched queued or running) deployment, else the latest; JSON null when none. */
    public function current(): JsonResponse
    {
        $d = Deployment::whereNotNull('dispatched_at')->whereIn('status', ['queued', 'running'])->orderByDesc('id')->first()
            ?? Deployment::orderByDesc('id')->first();

        return $d ? response()->json($d->toApiArray()) : JsonResponse::fromJsonString('null');
    }

    /** Build callback: no session; authenticated by an HMAC-SHA256 signature of the raw body. */
    public function status(Request $request, int $deployment, PublishService $publisher): JsonResponse
    {
        if (! $this->validSignature($request)) {
            return response()->json(['message' => 'Invalid signature.'], 401);
        }

        // The signed body names its deployment, so a signed callback cannot be replayed against another one.
        $bodyId = $request->json('deploymentId');
        if (! (is_int($bodyId) || (is_string($bodyId) && ctype_digit($bodyId))) || (int) $bodyId !== $deployment) {
            return response()->json(['message' => 'Invalid signature.'], 401);
        }

        $d = Deployment::findOrFail($deployment);
        $data = $request->validate([
            'status' => ['required', Rule::in(['running', 'success', 'failed'])],
            'runUrl' => ['nullable', 'string', 'url:https', 'max:500'],
            'message' => ['nullable', 'string', 'max:2000'],
        ]);

        $changed = $publisher->applyStatus($d, $data['status'], $data['runUrl'] ?? null, $data['message'] ?? null);

        return response()->json(['ok' => true, 'ignored' => ! $changed]);
    }

    private function validSignature(Request $request): bool
    {
        $secret = (string) config('hive.deploy_callback_secret');
        $header = (string) $request->header('X-Hive-Signature', '');
        if ($secret === '' || ! str_starts_with($header, 'sha256=')) {
            return false;
        }

        return hash_equals(hash_hmac('sha256', $request->getContent(), $secret), strtolower(substr($header, 7)));
    }
}

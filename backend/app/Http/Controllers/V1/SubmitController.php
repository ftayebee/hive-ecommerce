<?php

namespace App\Http\Controllers\V1;

use App\Events\SubmissionReceived;
use App\Forms\SpamGuard;
use App\Forms\SubmissionRules;
use App\Http\Controllers\Controller;
use App\Models\Form;
use App\Models\Submission;
use Illuminate\Contracts\Cache\LockTimeoutException;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Validator;

class SubmitController extends Controller
{
    public function __invoke(Request $request, string $key): JsonResponse
    {
        $form = Form::where('key', $key)->first();
        if (! $form || ! $form->published_data) {
            return SpamGuard::fail(404, 'Unknown form.');
        }

        if ($early = SpamGuard::check($request)) {
            return $early;
        }
        $in = SpamGuard::body($request);

        $version = $in['version'] ?? null;
        $config = null;
        $usedVersion = (int) $form->published_version;
        if (is_int($version) || (is_string($version) && ctype_digit($version))) {
            $config = $form->publishedConfigForVersion((int) $version);
            if ($config !== null) {
                $usedVersion = (int) $version;
            }
        }
        $config ??= $form->published_data;

        $data = SubmissionRules::sanitise($config, $in);
        $built = SubmissionRules::for($config);
        $v = Validator::make($data, $built['rules'], $built['messages']);

        $errors = [];
        if ($v->fails()) {
            foreach ($v->errors()->messages() as $k => $msgs) {
                $errors[explode('.', $k)[0]] ??= $msgs[0];
            }
        }
        foreach (SubmissionRules::activeFields($config) as $f) {
            if ($f['type'] === 'textarea' && isset($data[$f['name']])
                && preg_match_all('#https?://#i', $data[$f['name']]) > 3) {
                $errors[$f['name']] = 'Please include no more than three links.';
            }
        }
        if ($errors) {
            return response()->json(['ok' => false, 'message' => 'Please check the highlighted fields.', 'errors' => $errors], 422);
        }

        $stored = array_filter($data, fn ($x) => $x !== null);
        if ($key === 'service-inquiry') {
            $service = SubmissionRules::clean($in['service'] ?? '', 120);
            if ($service !== '') {
                $stored['service'] = $service;
            }
        }

        $ipHash = SpamGuard::ipHash($request);
        ksort($stored);
        $dedupe = hash('sha256', $key.$ipHash.json_encode($stored, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

        try {
            Cache::lock('submit:'.$dedupe, 10)->block(3, function () use ($dedupe, $key, $stored, $request, $ipHash, $usedVersion, $in) {
                $dupe = Submission::where('dedupe_hash', $dedupe)->where('created_at', '>=', now()->subSeconds(60))->exists();
                if ($dupe) {
                    return;
                }

                $submission = Submission::create([
                    'form_key' => $key,
                    'data' => $stored,
                    'status' => 'new',
                    'page' => SubmissionRules::clean($in['page'] ?? '', 200) ?: null,
                    'ip_hash' => $ipHash,
                    'user_agent' => mb_substr((string) $request->userAgent(), 0, 255) ?: null,
                    'form_version' => $usedVersion,
                    'dedupe_hash' => $dedupe,
                ]);

                // Only stored submissions count against the rate limit; duplicates do not.
                SpamGuard::hit($request);
                SubmissionReceived::dispatch($submission);
            });
        } catch (LockTimeoutException) {
            // An identical submission is still being stored: treat this one as the duplicate.
        }

        return response()->json(['ok' => true]);
    }
}

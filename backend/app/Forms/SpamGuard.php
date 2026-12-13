<?php

namespace App\Forms;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\RateLimiter;

class SpamGuard
{
    public const MAX_BYTES = 20000;

    public const MIN_ELAPSED_MS = 3000;

    public const RATE_MAX = 5;

    public const RATE_WINDOW = 900;

    public static function ip(Request $r): string
    {
        if (config('hive.trust_cf_ip')) {
            $cf = trim((string) $r->headers->get('CF-Connecting-IP', ''));
            if ($cf !== '') {
                return $cf;
            }
        }

        return (string) ($r->ip() ?: '0.0.0.0');
    }

    public static function ipHash(Request $r): string
    {
        return hash('sha256', self::ip($r).config('app.key'));
    }

    public static function body(Request $r): ?array
    {
        $in = json_decode($r->getContent(), true);

        return is_array($in) ? $in : null;
    }

    /** Count a valid submission against the caller's rate limit. */
    public static function hit(Request $r): void
    {
        RateLimiter::hit('submit:'.self::ipHash($r), self::RATE_WINDOW);
    }

    public static function check(Request $r): ?JsonResponse
    {
        if (strlen($r->getContent()) >= self::MAX_BYTES) {
            return self::fail(413, 'Request too large.');
        }
        $in = self::body($r);
        if ($in === null) {
            return self::fail(400, 'Invalid request.');
        }

        // Bots get a silent success so they do not retry.
        if (! empty($in['website']) || (int) ($in['elapsed'] ?? 0) < self::MIN_ELAPSED_MS) {
            return response()->json(['ok' => true]);
        }

        if (RateLimiter::tooManyAttempts('submit:'.self::ipHash($r), self::RATE_MAX)) {
            return self::fail(429, 'Too many submissions. Please try again later or email us directly.');
        }

        $secret = (string) config('hive.turnstile.secret');
        if ($secret !== '') {
            try {
                $res = Http::asForm()->timeout(8)->post('https://challenges.cloudflare.com/turnstile/v0/siteverify', [
                    'secret' => $secret,
                    'response' => (string) ($in['turnstile'] ?? ''),
                    'remoteip' => self::ip($r),
                ]);
                $ok = (bool) $res->json('success');
            } catch (\Throwable) {
                $ok = false;
            }
            if (! $ok) {
                return self::fail(400, 'Verification failed. Please refresh the page and try again.');
            }
        }

        return null;
    }

    public static function fail(int $status, string $message): JsonResponse
    {
        return response()->json(['ok' => false, 'message' => $message], $status);
    }
}

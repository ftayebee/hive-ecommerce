<?php

return [
    'site_url' => env('HIVE_SITE_URL', 'https://hiveecommerce.com'),
    'admin_url' => env('HIVE_ADMIN_URL', 'https://admin.hiveecommerce.com'),
    'retention_months' => (int) env('HIVE_SUBMISSION_RETENTION_MONTHS', 24),
    'export_token' => env('HIVE_EXPORT_TOKEN'),
    'deploy_callback_secret' => env('HIVE_DEPLOY_CALLBACK_SECRET'),
    // Seconds a publish request waits for the publish lock before giving up (then retried by the scheduler).
    'publish_lock_wait' => 10,
    'github' => [
        'token' => env('HIVE_GITHUB_TOKEN'),
        'repo' => env('HIVE_GITHUB_REPO', 'ftayebee/hive-ecommerce'),
        'workflow' => env('HIVE_GITHUB_WORKFLOW', 'site-publish.yml'),
        'ref' => env('HIVE_GITHUB_REF', 'main'),
    ],
    // Trust the CF-Connecting-IP header for the client IP (only when the API is behind Cloudflare).
    'trust_cf_ip' => (bool) env('HIVE_TRUST_CF_IP', false),
    // Trusted proxy IPs for X-Forwarded-For: comma list, or * ; empty = none.
    'trusted_proxies' => env('HIVE_TRUSTED_PROXIES', ''),
    // Seconds between attempts of a failed notification job (3 tries total).
    'notifications' => [
        'backoff' => [60, 300],
    ],
    'turnstile' => [
        'site_key' => env('HIVE_TURNSTILE_SITE_KEY'),
        'secret' => env('HIVE_TURNSTILE_SECRET'),
    ],
];

<?php
/**
 * Copy this file to `hive-config.php` in the directory ABOVE public_html
 * (e.g. /home/USER/domains/hiveecommerce.com/hive-config.php), which is preferred,
 * or to `public_html/api/config.php` (protected by api/.htaccess).
 * Never commit real credentials.
 */
return [
    // Where leads are delivered
    'to' => 'leads@hiveecommerce.com',
    // Must be a mailbox on your domain (SPF/DKIM aligned)
    'from' => 'website@hiveecommerce.com',
    'from_name' => 'Hive Ecommerce Website',

    // Requests from other origins are rejected
    'allowed_origins' => ['https://hiveecommerce.com', 'https://www.hiveecommerce.com'],

    // Hostinger SMTP: smtp.hostinger.com, port 465 + ssl (or 587 + tls)
    'smtp' => [
        'host' => 'smtp.hostinger.com',
        'port' => 465,
        'secure' => 'ssl', // 'ssl' | 'tls'
        'user' => 'website@hiveecommerce.com',
        'pass' => 'CHANGE_ME',
    ],

    // Optional: Cloudflare Turnstile secret (also set NUXT_PUBLIC_TURNSTILE_SITE_KEY at build time)
    'turnstile_secret' => '',

    // Optional: POST each lead as JSON to a CRM / Zapier / Make / Slack workflow URL
    'webhook_url' => '',

    'rate_limit' => ['max' => 5, 'window' => 900], // 5 submissions per 15 min per IP
    'min_seconds' => 3,                             // reject submissions faster than this
    'storage_dir' => '',                            // default: ../hive-form-data (outside public_html)
];

<?php
/**
 * Hive Ecommerce — lead form endpoint (Hostinger / any PHP 8.1+ host)
 * ---------------------------------------------------------------------------
 * Accepts JSON POSTs from the Growth Audit, Contact and service inquiry forms.
 * Security layers:
 *   1. POST + JSON only, payload size limit, same-origin check
 *   2. Honeypot field + minimum time-to-submit
 *   3. Per-IP rate limiting (file based, stored outside the web root when possible)
 *   4. Optional Cloudflare Turnstile verification
 *   5. Strict server-side validation & sanitisation, header-injection safe email
 * Delivery: SMTP (recommended) or PHP mail(); optional JSON webhook (CRM/Slack/Sheets).
 *
 * Configuration: copy `deploy/hive-config.sample.php` (repository) to
 * `hive-config.php` ONE LEVEL ABOVE public_html (preferred) or to
 * `public_html/api/config.php` (denied by api/.htaccess), and fill in your values.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Referrer-Policy: same-origin');

function respond(int $code, array $body): never {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

// ── Config ───────────────────────────────────────────────────────────────
$configPaths = [dirname(__DIR__, 2) . '/hive-config.php', __DIR__ . '/config.php'];
$config = null;
foreach ($configPaths as $p) {
    if (is_file($p)) { $config = require $p; break; }
}
if (!is_array($config)) {
    respond(500, ['ok' => false, 'message' => 'The form is not configured yet. Please email us directly.']);
}
$cfg = array_replace_recursive([
    'to' => '', 'from' => '', 'from_name' => 'Hive Ecommerce Website',
    'allowed_origins' => [],
    'smtp' => ['host' => '', 'port' => 465, 'secure' => 'ssl', 'user' => '', 'pass' => ''],
    'turnstile_secret' => '',
    'webhook_url' => '',
    'rate_limit' => ['max' => 5, 'window' => 900],
    'min_seconds' => 3,
    'storage_dir' => '',
], $config);

// ── Method / size / origin ───────────────────────────────────────────────
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, ['ok' => false, 'message' => 'Method not allowed.']);

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $cfg['allowed_origins'] && !in_array($origin, $cfg['allowed_origins'], true)) {
    respond(403, ['ok' => false, 'message' => 'Request not allowed.']);
}
$raw = file_get_contents('php://input', false, null, 0, 20000);
if ($raw === false || strlen($raw) >= 20000) respond(413, ['ok' => false, 'message' => 'Request too large.']);
$in = json_decode($raw, true);
if (!is_array($in)) respond(400, ['ok' => false, 'message' => 'Invalid request.']);

// ── Spam traps ───────────────────────────────────────────────────────────
// Silently "succeed" for bots so they don't retry.
if (!empty($in['website'])) respond(200, ['ok' => true]);
$elapsed = (int)($in['elapsed'] ?? 0);
if ($elapsed < ((int)$cfg['min_seconds'] * 1000)) respond(200, ['ok' => true]);

// ── Rate limit ───────────────────────────────────────────────────────────
$storage = $cfg['storage_dir'] ?: (is_writable(dirname(__DIR__, 2)) ? dirname(__DIR__, 2) . '/hive-form-data' : sys_get_temp_dir() . '/hive-form-data');
if (!is_dir($storage)) @mkdir($storage, 0700, true);
$ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rlFile = $storage . '/rl_' . hash('sha256', $ip) . '.json';
$now = time();
$hits = is_file($rlFile) ? (json_decode((string)file_get_contents($rlFile), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => $t > $now - (int)$cfg['rate_limit']['window']));
if (count($hits) >= (int)$cfg['rate_limit']['max']) {
    respond(429, ['ok' => false, 'message' => 'Too many submissions. Please try again later or email us directly.']);
}

// ── Turnstile (optional) ─────────────────────────────────────────────────
if ($cfg['turnstile_secret'] !== '') {
    $token = (string)($in['turnstile'] ?? '');
    $ctx = stream_context_create(['http' => [
        'method' => 'POST', 'timeout' => 8,
        'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
        'content' => http_build_query(['secret' => $cfg['turnstile_secret'], 'response' => $token, 'remoteip' => $ip]),
    ]]);
    $vr = json_decode((string)@file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx), true);
    if (empty($vr['success'])) respond(400, ['ok' => false, 'message' => 'Verification failed. Please refresh the page and try again.']);
}

// ── Validation ───────────────────────────────────────────────────────────
function clean(mixed $v, int $max = 300): string {
    $s = is_scalar($v) ? (string)$v : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s) ?? '';
    return mb_substr(trim($s), 0, $max);
}
$forms = ['growth-audit' => 'Growth Audit request', 'contact' => 'Contact inquiry', 'service-inquiry' => 'Service inquiry'];
$form = clean($in['form'] ?? '', 40);
if (!isset($forms[$form])) respond(400, ['ok' => false, 'message' => 'Unknown form.']);

$fields = [
    'name' => clean($in['name'] ?? '', 120),
    'email' => clean($in['email'] ?? '', 200),
    'company' => clean($in['company'] ?? '', 200),
    'store' => clean($in['store'] ?? '', 300),
    'marketplace' => clean($in['marketplace'] ?? '', 60),
    'interest' => clean($in['interest'] ?? '', 80),
    'service' => clean($in['service'] ?? '', 120),
    'revenue' => clean($in['revenue'] ?? '', 60),
    'adSpend' => clean($in['adSpend'] ?? '', 60),
    'challenge' => clean($in['challenge'] ?? '', 120),
    'source' => clean($in['source'] ?? '', 80),
    'message' => clean($in['message'] ?? '', 3000),
    'page' => clean($in['page'] ?? '', 200),
];
$errors = [];
if ($fields['name'] === '') $errors['name'] = 'Please enter your name.';
if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
if (empty($in['consent'])) $errors['consent'] = 'Please confirm consent.';
if ($form === 'growth-audit') {
    if ($fields['store'] === '') $errors['store'] = 'Please enter your store URL or brand name.';
    if ($fields['marketplace'] === '') $errors['marketplace'] = 'Please choose your main marketplace.';
} elseif (mb_strlen($fields['message']) < 10) {
    $errors['message'] = 'Please add a little more detail.';
}
// Link-spam heuristic
if (preg_match_all('#https?://#i', $fields['message']) > 3) $errors['message'] = 'Please include no more than three links.';
if ($errors) respond(422, ['ok' => false, 'message' => 'Please check the highlighted fields.', 'errors' => $errors]);

// Record the hit only for valid submissions
$hits[] = $now;
@file_put_contents($rlFile, json_encode($hits), LOCK_EX);

// ── Compose ──────────────────────────────────────────────────────────────
$labels = [
    'name' => 'Name', 'email' => 'Email', 'company' => 'Company', 'store' => 'Store / brand', 'marketplace' => 'Main marketplace',
    'interest' => 'Interested in', 'service' => 'Service page', 'revenue' => 'Monthly revenue', 'adSpend' => 'Monthly ad spend',
    'challenge' => 'Biggest challenge', 'source' => 'Heard about us via', 'message' => 'Message', 'page' => 'Submitted from',
];
$lines = [];
foreach ($labels as $k => $label) {
    if ($fields[$k] !== '') $lines[] = $label . ': ' . $fields[$k];
}
$subject = $forms[$form] . ' — ' . $fields['name'] . ($fields['company'] ? ' (' . $fields['company'] . ')' : '');
$subject = str_replace(["\r", "\n"], ' ', $subject);
$body = implode("\n", $lines) . "\n\n— Sent " . gmdate('Y-m-d H:i') . " UTC from hiveecommerce.com\n";

// ── Deliver ──────────────────────────────────────────────────────────────
function smtp_send(array $s, string $from, string $fromName, string $to, string $replyTo, string $subject, string $body): bool {
    $host = ($s['secure'] === 'ssl' ? 'ssl://' : '') . $s['host'];
    $fp = @stream_socket_client($host . ':' . (int)$s['port'], $errno, $errstr, 15);
    if (!$fp) return false;
    stream_set_timeout($fp, 15);
    $read = function () use ($fp): string { $d = ''; while (($l = fgets($fp, 515)) !== false) { $d .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $d; };
    $cmd = function (string $c, array $ok) use ($fp, $read): bool { fwrite($fp, $c . "\r\n"); return in_array((int)substr($read(), 0, 3), $ok, true); };
    $read();
    $ehlo = 'EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost');
    if (!$cmd($ehlo, [250])) return false;
    if ($s['secure'] === 'tls') {
        if (!$cmd('STARTTLS', [220])) return false;
        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) return false;
        if (!$cmd($ehlo, [250])) return false;
    }
    if (!$cmd('AUTH LOGIN', [334]) || !$cmd(base64_encode($s['user']), [334]) || !$cmd(base64_encode($s['pass']), [235])) return false;
    if (!$cmd("MAIL FROM:<$from>", [250]) || !$cmd("RCPT TO:<$to>", [250, 251]) || !$cmd('DATA', [354])) return false;
    $headers = [
        'Date: ' . date('r'),
        'From: =?UTF-8?B?' . base64_encode($fromName) . "?= <$from>",
        "To: <$to>",
        "Reply-To: <$replyTo>",
        'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . (explode('@', $from)[1] ?? 'localhost') . '>',
    ];
    $data = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($body)) . "\r\n.";
    if (!$cmd($data, [250])) return false;
    $cmd('QUIT', [221]);
    fclose($fp);
    return true;
}

$replyTo = filter_var($fields['email'], FILTER_SANITIZE_EMAIL);
$sent = false;
if ($cfg['to'] !== '' && $cfg['from'] !== '') {
    if ($cfg['smtp']['host'] !== '') {
        $sent = smtp_send($cfg['smtp'], $cfg['from'], $cfg['from_name'], $cfg['to'], $replyTo, $subject, $body);
    } else {
        $headers = 'From: ' . $cfg['from_name'] . ' <' . $cfg['from'] . ">\r\nReply-To: <$replyTo>\r\nContent-Type: text/plain; charset=UTF-8";
        $sent = @mail($cfg['to'], '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
    }
}

$hooked = false;
if ($cfg['webhook_url'] !== '') {
    $ctx = stream_context_create(['http' => [
        'method' => 'POST', 'timeout' => 8, 'ignore_errors' => true,
        'header' => "Content-Type: application/json\r\n",
        'content' => json_encode(['form' => $form, 'submitted_at' => gmdate('c')] + $fields),
    ]]);
    $hooked = @file_get_contents($cfg['webhook_url'], false, $ctx) !== false;
}

// Always keep a private backup copy (outside web root when possible)
@file_put_contents($storage . '/leads.jsonl', json_encode(['form' => $form, 'at' => gmdate('c')] + $fields) . "\n", FILE_APPEND | LOCK_EX);

if (!$sent && !$hooked) {
    respond(502, ['ok' => false, 'message' => 'We received your details but could not send the notification. Please also email us directly.']);
}
respond(200, ['ok' => true]);

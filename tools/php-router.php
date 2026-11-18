<?php
/**
 * Local preview router for the static build (mimics Hostinger/LiteSpeed):
 *   php -S 127.0.0.1:8790 -t .output/public tools/php-router.php
 * - /path/ → /path/index.html, trailing-slash redirects
 * - gzip for text assets (like production)
 * - runs /api/*.php, falls back to 404.html
 */
$root = $_SERVER['DOCUMENT_ROOT'];
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$file = $root . $uri;

if (str_ends_with($uri, '.php') && is_file($file)) return false;

if (is_dir($file)) {
    if (!str_ends_with($uri, '/')) { header('Location: ' . $uri . '/', true, 301); exit; }
    $file = rtrim($file, '/') . '/index.html';
}
$status = 200;
if (!is_file($file)) { $status = 404; $file = $root . '/404.html'; }

$types = [
    'html' => 'text/html; charset=utf-8', 'js' => 'text/javascript', 'css' => 'text/css', 'json' => 'application/json',
    'svg' => 'image/svg+xml', 'xml' => 'application/xml', 'txt' => 'text/plain', 'png' => 'image/png', 'woff2' => 'font/woff2',
    'webp' => 'image/webp', 'avif' => 'image/avif', 'ico' => 'image/x-icon', 'wasm' => 'application/wasm',
];
$ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
http_response_code($status);
header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
if (str_contains($uri, '/_nuxt/')) header('Cache-Control: public, max-age=31536000, immutable');
$body = file_get_contents($file);
$compressible = in_array($ext, ['html', 'js', 'css', 'json', 'svg', 'xml', 'txt'], true);
if ($compressible && str_contains($_SERVER['HTTP_ACCEPT_ENCODING'] ?? '', 'gzip')) {
    $body = gzencode($body, 6);
    header('Content-Encoding: gzip');
    header('Vary: Accept-Encoding');
}
header('Content-Length: ' . strlen($body));
echo $body;

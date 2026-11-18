<?php
// Local QA only: accepts webhook POSTs and records them. Run: php -S 127.0.0.1:8791 -t tools/mock-webhook
file_put_contents(__DIR__ . '/received.jsonl', file_get_contents('php://input') . "\n", FILE_APPEND);
header('Content-Type: application/json');
echo '{"received":true}';

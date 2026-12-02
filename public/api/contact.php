<?php
/**
 * UXNOVA enquiry form handler (Hostinger shared hosting / PHP).
 *
 * SWITCHED OFF BY DEFAULT. It does nothing until a file named contact-config.php exists next to it
 * (copy contact-config.sample.php, fill it in, upload it ONLY to the server; never commit it).
 * Do not enable until the hello@uxnova.in mailbox is confirmed working.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

$configFile = __DIR__ . '/contact-config.php';
if (!is_file($configFile)) {
    respond(503, ['ok' => false, 'error' => 'disabled']);
}
$config = require $configFile;

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Only accept requests that come from our own site
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !empty($config['allowed_origin']) && !hash_equals($config['allowed_origin'], $origin)) {
    respond(403, ['ok' => false, 'error' => 'origin']);
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
$d = is_string($raw) ? json_decode($raw, true) : null;
if (!is_array($d)) {
    respond(400, ['ok' => false, 'error' => 'bad_request']);
}

// Spam traps: hidden field must be empty, and a human takes more than 3 seconds to fill the form
if (!empty($d['website']) || (int)($d['elapsed'] ?? 0) < 3000) {
    respond(200, ['ok' => true]); // pretend success to bots, send nothing
}

// Rate limit: max 5 enquiries per hour per IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucket = sys_get_temp_dir() . '/uxnova_rl_' . hash('sha256', $ip);
$now = time();
$hits = [];
if (is_file($bucket)) {
    $hits = array_filter(array_map('intval', explode(',', (string)file_get_contents($bucket))), fn($t) => $t > $now - 3600);
}
if (count($hits) >= 5) {
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}

// Clean + validate (never trust the browser)
$clean = fn($v, int $max) => mb_substr(trim(preg_replace('/[\r\n\t]+/', ' ', strip_tags((string)$v))), 0, $max);
$f = [
    'name' => $clean($d['name'] ?? '', 100),
    'business' => $clean($d['business'] ?? '', 120),
    'email' => $clean($d['email'] ?? '', 150),
    'phone' => $clean($d['phone'] ?? '', 20),
    'location' => $clean($d['location'] ?? '', 100),
    'service' => $clean($d['service'] ?? '', 30),
    'package' => $clean($d['package'] ?? '', 30),
    'budget' => $clean($d['budget'] ?? '', 30),
];
$message = mb_substr(trim(strip_tags((string)($d['message'] ?? ''))), 0, 2000);

$errors = [];
if (mb_strlen($f['name']) < 2) $errors['name'] = 'Please enter your full name.';
if (!filter_var($f['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
if (!preg_match('/^\+?[0-9\s\-().]{8,20}$/', $f['phone'])) $errors['phone'] = 'Please enter a valid phone number.';
if ($f['service'] === '') $errors['service'] = 'Please choose the service you need.';
if (mb_strlen($message) < 10) $errors['message'] = 'Please tell us a little about your project.';
if ($errors) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}

$body = "New enquiry from the UXNOVA website\n\n";
foreach (['name' => 'Name', 'business' => 'Business', 'email' => 'Email', 'phone' => 'Phone', 'location' => 'Location',
          'service' => 'Service', 'package' => 'Package', 'budget' => 'Budget'] as $k => $label) {
    if ($f[$k] !== '') $body .= "$label: {$f[$k]}\n";
}
$body .= "\nProject:\n$message\n\nIP: $ip\n";

$headers = [
    'From' => $config['from'],
    'Reply-To' => $f['email'], // already stripped of line breaks, so no header injection
    'Content-Type' => 'text/plain; charset=UTF-8',
    'X-Mailer' => 'UXNOVA contact form',
];
$headerStr = '';
foreach ($headers as $k => $v) $headerStr .= "$k: $v\r\n";

$sent = mail($config['to'], '=?UTF-8?B?' . base64_encode('New website enquiry: ' . $f['name']) . '?=', $body, $headerStr);
if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'mail_failed']);
}

$hits[] = $now;
@file_put_contents($bucket, implode(',', $hits), LOCK_EX);
respond(200, ['ok' => true]);

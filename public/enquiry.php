<?php
// Enquiry form handler for Hostinger (PHP mail()).
// Settings live OUTSIDE the web root in enquiry-config.php, next to public_html:
//   <?php return ['to' => 'sales@example.com', 'from' => 'website@bthglobalindia.com'];
// 'from' must be a mailbox on the site's own domain or Hostinger will reject it.

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function reply(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, ['ok' => false, 'error' => 'Method not allowed.']);

$configFile = dirname(__DIR__) . '/enquiry-config.php';
$config = is_file($configFile) ? require $configFile : null;
if (!is_array($config) || empty($config['to']) || empty($config['from'])) {
    reply(500, ['ok' => false, 'error' => 'The form is not set up yet. Please try again later.']);
}

// Spam checks: honeypot filled, or sent faster than a person could type.
if (trim($_POST['website'] ?? '') !== '' || (int)($_POST['elapsed'] ?? 0) < 3) {
    reply(200, ['ok' => true]); // pretend success so bots learn nothing
}

// Simple per-IP limit: 5 enquiries per hour.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/bth-enquiry-' . md5($ip);
$hits = array_filter(is_file($rateFile) ? (array)json_decode((string)file_get_contents($rateFile), true) : [], fn($t) => $t > time() - 3600);
if (count($hits) >= 5) reply(429, ['ok' => false, 'error' => 'Too many enquiries from this connection. Please try again later.']);

function clean(string $key, int $max): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr($v, 0, $max);
}
function oneLine(string $v): string { return trim(preg_replace('/[\r\n]+/', ' ', $v) ?? ''); }

$f = [
    'Name'         => oneLine(clean('name', 100)),
    'Company'      => oneLine(clean('company', 150)),
    'Email'        => oneLine(clean('email', 150)),
    'Phone'        => oneLine(clean('phone', 40)),
    'Category'     => oneLine(clean('category', 60)),
    'Products'     => oneLine(clean('products', 300)),
    'Quantity'     => oneLine(clean('quantity', 100)),
    'Target date'  => oneLine(clean('target_date', 20)),
    'Location'     => oneLine(clean('location', 100)),
    'Message'      => clean('message', 5000),
];

foreach (['Name', 'Company', 'Email', 'Phone'] as $req) {
    if ($f[$req] === '') reply(422, ['ok' => false, 'error' => "Please fill in $req."]);
}
if (!filter_var($f['Email'], FILTER_VALIDATE_EMAIL)) reply(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
if (!preg_match('/^[0-9+()\-. ]{6,40}$/', $f['Phone'])) reply(422, ['ok' => false, 'error' => 'Please enter a valid phone number.']);

// Attachments: up to 5 files, 5 MB each, checked by real file type.
$allowed = [
    'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'application/pdf' => 'pdf',
    'application/msword' => 'doc', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' => 'docx',
    'application/vnd.ms-excel' => 'xls', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' => 'xlsx',
    'application/zip' => null, // docx/xlsx are sometimes detected as zip; extension decides below
];
$files = [];
if (!empty($_FILES['files']) && is_array($_FILES['files']['name'])) {
    $count = 0;
    foreach ($_FILES['files']['name'] as $i => $name) {
        $err = $_FILES['files']['error'][$i];
        if ($err === UPLOAD_ERR_NO_FILE) continue;
        if (++$count > 5) reply(422, ['ok' => false, 'error' => 'Please attach up to 5 files.']);
        if ($err !== UPLOAD_ERR_OK || $_FILES['files']['size'][$i] > 5 * 1024 * 1024) {
            reply(422, ['ok' => false, 'error' => 'Each file must be under 5 MB.']);
        }
        $tmp = $_FILES['files']['tmp_name'][$i];
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($tmp) ?: '';
        $ext = strtolower(pathinfo($name, PATHINFO_EXTENSION));
        $ok = array_key_exists($mime, $allowed) && ($allowed[$mime] === null ? in_array($ext, ['docx', 'xlsx'], true) : true);
        if (!$ok) reply(422, ['ok' => false, 'error' => 'Attachments must be images, PDF, Word or Excel files.']);
        $safe = preg_replace('/[^A-Za-z0-9._-]+/', '_', basename($name)) ?: "file-$count.$ext";
        $files[] = ['name' => $safe, 'mime' => $mime, 'data' => file_get_contents($tmp)];
    }
}

// Build the email.
$subject = 'Website enquiry: ' . $f['Company'] . ($f['Category'] ? ' (' . $f['Category'] . ')' : '');
$text = "New enquiry from the website.\r\n\r\n";
foreach ($f as $k => $v) {
    if ($v === '' || $k === 'Message') continue;
    $text .= str_pad($k . ':', 14) . $v . "\r\n";
}
if ($f['Message'] !== '') $text .= "\r\nMessage:\r\n" . str_replace(["\r\n", "\n"], "\r\n", $f['Message']) . "\r\n";
if ($files) $text .= "\r\nAttachments: " . count($files) . "\r\n";

$boundary = 'bth-' . bin2hex(random_bytes(12));
$headers = [
    'From: BTH Global website <' . $config['from'] . '>',
    'Reply-To: ' . mb_encode_mimeheader(preg_replace('/[<>"(),;:@\\\\]/', '', $f['Name']) ?: 'Enquiry', 'UTF-8') . ' <' . $f['Email'] . '>',
    'MIME-Version: 1.0',
    'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
];
$body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
      . chunk_split(base64_encode($text)) . "\r\n";
foreach ($files as $file) {
    $body .= "--$boundary\r\nContent-Type: {$file['mime']}; name=\"{$file['name']}\"\r\n"
           . "Content-Disposition: attachment; filename=\"{$file['name']}\"\r\nContent-Transfer-Encoding: base64\r\n\r\n"
           . chunk_split(base64_encode($file['data'])) . "\r\n";
}
$body .= "--$boundary--\r\n";

$sent = mail($config['to'], mb_encode_mimeheader($subject, 'UTF-8'), $body, implode("\r\n", $headers), '-f' . $config['from']);
if (!$sent) reply(500, ['ok' => false, 'error' => 'Your enquiry could not be sent. Please try again later.']);

$hits[] = time();
@file_put_contents($rateFile, json_encode(array_values($hits)));
reply(200, ['ok' => true]);

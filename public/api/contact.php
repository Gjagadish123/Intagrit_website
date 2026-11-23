<?php

declare(strict_types=1);

/**
 * Form handler for the static site on Hostinger shared hosting. Receives the
 * enquiry form on /contact and the application form on /careers (kind=career,
 * with a resume attached), and emails both to RECIPIENT.
 *
 * Responses are JSON: {"ok":true}, or {"ok":false,"errors":{field:message}}.
 */

const RECIPIENT = 'info@intagrit.com';

// Only these hosts may send, and the From address is built from them, so a
// forged Host header can never reach the mail headers.
const ALLOWED_HOSTS = ['intagrit.com', 'www.intagrit.com', 'new.intagrit.in'];

const RATE_LIMIT = 8;
const RATE_WINDOW_SECONDS = 600;
const RESUME_MAX_BYTES = 5 * 1024 * 1024;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** Reads a POST value as trimmed text, capped at $max characters. */
function field(string $key, int $max): string
{
    $value = $_POST[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return trim(mb_substr(str_replace("\0", '', $value), 0, $max, 'UTF-8'));
}

/** Same as field(), with line breaks removed: these values are single-line. */
function line(string $key, int $max): string
{
    return trim((string) preg_replace('/[\r\n\t]+/', ' ', field($key, $max)));
}

/** True when this IP has used up its allowance for the current window. */
function rateLimited(string $ip): bool
{
    $path = sys_get_temp_dir() . '/intagrit_contact_' . hash('sha256', $ip);
    $handle = @fopen($path, 'c+');
    if ($handle === false) {
        return false; // A full temp disk must not cost us a real enquiry.
    }
    flock($handle, LOCK_EX);
    $now = time();
    $hits = json_decode((string) stream_get_contents($handle), true);
    $hits = array_values(array_filter(
        is_array($hits) ? $hits : [],
        static fn ($t): bool => is_int($t) && $t > $now - RATE_WINDOW_SECONDS
    ));
    $limited = count($hits) >= RATE_LIMIT;
    if (!$limited) {
        $hits[] = $now;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, (string) json_encode($hits));
    flock($handle, LOCK_UN);
    fclose($handle);
    return $limited;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false]);
}

$host = strtolower(explode(':', (string) ($_SERVER['HTTP_HOST'] ?? ''))[0]);
if (!in_array($host, ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false]);
}

// Browsers send Origin on cross-site posts; refuse forms hosted anywhere else.
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '' && strtolower((string) parse_url($origin, PHP_URL_HOST)) !== $host) {
    respond(403, ['ok' => false]);
}

// Bots get a success response so they have no signal to adapt to.
$elapsed = $_POST['_elapsed'] ?? null;
$tooFast = is_string($elapsed) && ctype_digit($elapsed) && (int) $elapsed < 2500;
if (field('website', 200) !== '' || $tooFast) {
    respond(200, ['ok' => true]);
}

$career = field('kind', 20) === 'career';

$name = line('name', 120);
$email = line('email', 190);
$phone = line('phone', 40);
$area = line('service', 120);
$profile = line('profile', 300);
$message = field('message', 5000);

$errors = [];
if (mb_strlen($name, 'UTF-8') < 2) {
    $errors['name'] = 'Please enter your name.';
}
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    $errors['email'] = 'Please enter a valid email address.';
}
if ($profile !== '' && (filter_var($profile, FILTER_VALIDATE_URL) === false || !preg_match('#^https?://#i', $profile))) {
    $errors['profile'] = 'Please enter a full link, starting with https://';
}
if (mb_strlen($message, 'UTF-8') < 10) {
    $errors['message'] = $career
        ? 'Please tell us a little about yourself.'
        : 'Please tell us a little more about what you need.';
}

// Resume: career applications only. The type is decided by the file's first
// bytes, never by its name or the browser's claim, and the attachment name is
// rebuilt from scratch so nothing the visitor typed reaches the mail headers.
$attachment = null;
if ($career) {
    $file = $_FILES['resume'] ?? null;
    $upload = is_array($file) ? (int) ($file['error'] ?? UPLOAD_ERR_NO_FILE) : UPLOAD_ERR_NO_FILE;
    if ($upload === UPLOAD_ERR_NO_FILE) {
        $errors['resume'] = 'Please attach your resume.';
    } elseif ($upload !== UPLOAD_ERR_OK || !is_uploaded_file((string) $file['tmp_name']) || (int) $file['size'] > RESUME_MAX_BYTES) {
        $errors['resume'] = 'Your resume must be a PDF or Word file under 5 MB.';
    } else {
        $data = (string) file_get_contents((string) $file['tmp_name']);
        $ext = strtolower(pathinfo((string) $file['name'], PATHINFO_EXTENSION));
        $types = [
            'pdf' => ["%PDF", 'application/pdf'],
            'docx' => ["PK\x03\x04", 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
            'doc' => ["\xD0\xCF\x11\xE0", 'application/msword'],
        ];
        if (!isset($types[$ext]) || strncmp($data, $types[$ext][0], strlen($types[$ext][0])) !== 0) {
            $errors['resume'] = 'Your resume must be a PDF or Word file under 5 MB.';
        } else {
            $slug = trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($name)), '-');
            $attachment = [
                'name' => 'resume-' . ($slug !== '' ? $slug : 'applicant') . '.' . $ext,
                'type' => $types[$ext][1],
                'data' => $data,
            ];
        }
    }
}

if ($errors !== []) {
    respond(422, ['ok' => false, 'errors' => $errors]);
}

if (rateLimited((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'))) {
    respond(429, ['ok' => false]);
}

$text = implode("\n", [
    $career ? 'New career application from the website' : 'New enquiry from the website',
    '',
    'Name:    ' . $name,
    'Email:   ' . $email,
    'Phone:   ' . ($phone !== '' ? $phone : '-'),
    ($career ? 'Area:    ' : 'Service: ') . ($area !== '' ? $area : '-'),
    ...($career ? ['Profile: ' . ($profile !== '' ? $profile : '-'), 'Resume:  attached'] : []),
    'Site:    ' . $host,
    '',
    'Message:',
    $message,
]);

$fromDomain = (string) preg_replace('/^www\./', '', $host);
$from = 'website@' . $fromDomain;

$headers = [
    'From: IntaGrit Website <' . $from . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
];

if ($attachment === null) {
    $headers[] = 'Content-Type: text/plain; charset=UTF-8';
    $headers[] = 'Content-Transfer-Encoding: base64';
    $body = chunk_split(base64_encode($text));
} else {
    $boundary = 'b_' . bin2hex(random_bytes(12));
    $headers[] = 'Content-Type: multipart/mixed; boundary="' . $boundary . '"';
    $body = implode("\r\n", [
        '--' . $boundary,
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        chunk_split(base64_encode($text)),
        '--' . $boundary,
        'Content-Type: ' . $attachment['type'] . '; name="' . $attachment['name'] . '"',
        'Content-Disposition: attachment; filename="' . $attachment['name'] . '"',
        'Content-Transfer-Encoding: base64',
        '',
        chunk_split(base64_encode($attachment['data'])),
        '--' . $boundary . '--',
        '',
    ]);
}

$subject = '=?UTF-8?B?' . base64_encode(($career ? 'Career application from ' : 'Website enquiry from ') . $name) . '?=';

$sent = mail(RECIPIENT, $subject, $body, implode("\r\n", $headers), '-f' . $from);

if (!$sent) {
    error_log('contact.php: mail() returned false');
    respond(502, ['ok' => false]);
}

respond(200, ['ok' => true]);

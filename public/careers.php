<?php
/* Sodano Consulting – invio delle candidature spontanee con CV allegato.
   Stesse impostazioni di contact.php. Il CV non viene salvato sul server: parte solo per email.
   Sul server PHP deve accettare almeno 2 MB (upload_max_filesize e post_max_size, default di PHP). */

$TO   = 'info@sodanoconsulting.it';
$FROM = 'noreply@sodanoconsulting.it'; // deve essere una casella del vostro dominio
$MIN_SECONDS = 3;
$MAX_PER_HOUR = 5;
$MAX_BYTES = 2 * 1024 * 1024;
$TYPES = [
  'pdf'  => ['application/pdf'],
  'doc'  => ['application/msword', 'application/x-ole-storage', 'application/CDFV2', 'application/vnd.ms-office'],
  'docx' => ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip']
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function out($code, $arr) { http_response_code($code); echo json_encode($arr); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false, 'error' => 'method']);

$d = $_POST;
if (!empty($d['website'])) out(200, ['ok' => true]);
if (isset($d['elapsed']) && intval($d['elapsed']) < $MIN_SECONDS * 1000) out(200, ['ok' => true]);

$ip = $_SERVER['REMOTE_ADDR'] ?? 'x';
$f = sys_get_temp_dir() . '/sodano_rl_' . md5($ip);
$hits = array_filter(@json_decode(@file_get_contents($f), true) ?: [], fn($t) => $t > time() - 3600);
if (count($hits) >= $MAX_PER_HOUR) out(429, ['ok' => false, 'error' => 'rate_limit']);
$hits[] = time(); @file_put_contents($f, json_encode(array_values($hits)));

$clean = fn($v, $max = 200) => trim(mb_substr(str_replace(["\r", "\n"], ' ', strip_tags((string)($v ?? ''))), 0, $max));
$name    = $clean($d['name'] ?? '');
$email   = filter_var(trim($d['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone   = $clean($d['phone'] ?? '', 40);
$area    = $clean($d['area'] ?? '', 40);
$role    = $clean($d['role'] ?? '', 120);
$lang    = $clean($d['lang'] ?? 'it', 5);
$message = trim(mb_substr(strip_tags((string)($d['message'] ?? '')), 0, 5000));
$consent = !empty($d['consent']) && $d['consent'] !== 'false';

if (!$name || !$email || !$consent) out(422, ['ok' => false, 'error' => 'validation']);

// CV: obbligatorio, max 2 MB, solo PDF / DOC / DOCX controllando anche il contenuto reale del file
$cv = $_FILES['cv'] ?? null;
if (!$cv || $cv['error'] === UPLOAD_ERR_NO_FILE) out(422, ['ok' => false, 'error' => 'cv_missing']);
if (in_array($cv['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) || $cv['size'] > $MAX_BYTES) out(413, ['ok' => false, 'error' => 'cv_size']);
if ($cv['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($cv['tmp_name'])) out(400, ['ok' => false, 'error' => 'cv_upload']);
$ext = strtolower(pathinfo($cv['name'], PATHINFO_EXTENSION));
$mime = (new finfo(FILEINFO_MIME_TYPE))->file($cv['tmp_name']);
if (!isset($TYPES[$ext]) || !in_array($mime, $TYPES[$ext], true)) out(415, ['ok' => false, 'error' => 'cv_type']);

$base = preg_replace('/[^A-Za-z0-9._-]+/', '-', pathinfo($cv['name'], PATHINFO_FILENAME));
$file = 'CV-' . (trim(mb_substr($base, 0, 60), '-.') ?: 'candidato') . '.' . $ext;
$content = chunk_split(base64_encode(file_get_contents($cv['tmp_name'])));

$subject = 'Candidatura – ' . ($role ?: 'spontanea') . " – $name";
$text = "Nuova candidatura da sodanoconsulting.it\n\n"
      . "Posizione: " . ($role ?: 'Candidatura spontanea') . "\nNome: $name\nEmail: $email\nTelefono: $phone\nArea di interesse: $area\nLingua: $lang\n\n"
      . "Presentazione:\n" . ($message ?: '-') . "\n\n"
      . "CV allegato: $file\n"
      . "Consenso privacy: sì – " . date('d/m/Y H:i') . " – IP $ip\n";

$b = 'b' . bin2hex(random_bytes(12));
$body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n$text\r\n"
      . "--$b\r\nContent-Type: $mime; name=\"$file\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$file\"\r\n\r\n$content\r\n"
      . "--$b--\r\n";

$headers = [
  'From: Sito Sodano Consulting <' . $FROM . '>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: multipart/mixed; boundary="' . $b . '"',
  'X-Mailer: PHP/' . phpversion()
];

$ok = @mail($TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . $FROM);
out($ok ? 200 : 500, ['ok' => (bool)$ok, 'error' => $ok ? null : 'mail']);

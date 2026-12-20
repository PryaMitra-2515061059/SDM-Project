<?php
/**
 * Koneksi PDO MySQL untuk Aiven.
 *
 * Environment Variables:
 * DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASS, DB_SSL_CA
 *
 * DB_SSL_CA menunjuk ke CA certificate Aiven (ca.pem).
 * Letakkan ca.pem di root project dan gunakan DB_SSL_CA=/app/ca.pem.
 */

$host = getenv('DB_HOST') ?: '';
$port = getenv('DB_PORT') ?: '3306';
$db   = getenv('DB_NAME') ?: '';
$user = getenv('DB_USER') ?: '';
$pass = getenv('DB_PASS') ?: '';
$sslCa = getenv('DB_SSL_CA') ?: '/app/ca.pem';

if ($host === '' || $db === '' || $user === '' || $pass === '') {
    error_log('Database configuration incomplete: check DB_HOST, DB_NAME, DB_USER, DB_PASS.');
    http_response_code(500);
    exit('Konfigurasi database belum lengkap. Periksa Environment Variables Vercel.');
}

if (!extension_loaded('pdo_mysql')) {
    error_log('PHP extension pdo_mysql is not loaded.');
    http_response_code(500);
    exit('Driver database PHP belum tersedia (pdo_mysql).');
}

if (!is_file($sslCa) || !is_readable($sslCa)) {
    error_log('Aiven CA certificate missing or unreadable: ' . $sslCa);
    http_response_code(500);
    exit('Sertifikat SSL database belum tersedia. Tambahkan ca.pem dari Aiven ke project dan atur DB_SSL_CA.');
}

// Aiven mendokumentasikan sslmode=verify-ca dan sslrootcert untuk koneksi PDO.
$dsn = "mysql:host={$host};port={$port};dbname={$db};sslmode=verify-ca;sslrootcert='{$sslCa}';charset=utf8mb4";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    error_log('MySQL connection failed: ' . $e->getMessage());
    http_response_code(500);
    exit('Koneksi database gagal. Periksa kredensial, izin jaringan, dan sertifikat SSL Aiven.');
}

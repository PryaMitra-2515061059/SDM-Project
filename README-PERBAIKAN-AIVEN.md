# Perbaikan SDM-Project untuk Aiven MySQL + Vercel

Paket ini disiapkan berdasarkan ZIP terbaru `SDM-Project-main (1).zip`.

## Temuan yang diperbaiki
1. `config/database.php` sebelumnya tidak mengatur SSL Aiven. Versi baru memakai PDO MySQL SSL CA.
2. `database.sql` sebelumnya menjalankan `CREATE DATABASE kopi_batin` dan `USE kopi_batin`. Pada layanan Aiven yang sudah memberi database `defaultdb`, import harus dijalankan ke database itu. File baru `database-aiven.sql` tidak membuat/mengganti database.
3. Hash admin awal pada SQL lama tidak cocok dengan password yang disebut README. Hash baru pada `database-aiven.sql` sudah dibuat untuk password `Admin12345!`.

## A. Siapkan sertifikat CA Aiven
1. Di Aiven Console, buka service MySQL > Overview.
2. Di bagian Connection information, pada baris CA certificate klik Show / Download.
3. Simpan file dengan nama `ca.pem`.
4. Letakkan `ca.pem` di folder utama project, sejajar dengan `Dockerfile`, `Caddyfile`, dan `index.php`.
5. Letakkan `ca.pem` di root project (sejajar dengan Dockerfile). Sertifikat CA adalah sertifikat publik, bukan password. Jangan pernah memasukkan password database ke repository.

## B. Ganti file koneksi
1. Ekstrak ZIP ini.
2. Salin folder `config` ke root project.
3. Replace `config/database.php`.
4. Jangan mengganti `Dockerfile` dan `Caddyfile` yang sudah ada, keduanya tetap diperlukan.

## C. Import schema
1. Di Aiven, pastikan database `defaultdb` tersedia (terlihat di Overview).
2. Buka Aiven > Tools > MySQL CLI atau gunakan MySQL Workbench/phpMyAdmin yang mendukung koneksi SSL.
3. Pilih database `defaultdb`.
4. Import file `database-aiven.sql`.
5. Jalankan hanya satu kali pada database kosong agar tidak bentrok dengan tabel yang sudah ada.

## D. Environment Variables di Vercel
Project > Settings > Environment Variables. Tambahkan:

- `DB_HOST` = host yang terlihat di Aiven Overview (tanpa `mysql://`)
- `DB_PORT` = `13410` (gunakan port aktual dari dashboard)
- `DB_NAME` = `defaultdb`
- `DB_USER` = `avnadmin`
- `DB_PASS` = password Aiven
- `DB_SSL_CA` = `/app/ca.pem`

Pilih Production (dan Preview jika dibutuhkan), lalu Save dan Redeploy.

## E. Akun admin setelah import
- Email: `admin@kopibatin.test`
- Password: `Admin12345!`

Segera login dan ganti password melalui Dashboard Admin > Pengaturan > Ganti Password.

## Catatan keamanan dan operasional
- Jangan pernah mengirim DB_PASS melalui chat atau memasukkannya ke GitHub.
- Jangan gunakan `localhost` sebagai DB_HOST.
- `database-aiven.sql` dibuat untuk database `defaultdb` yang kosong. Jangan import berulang kali ke database yang sudah berisi data.
- Jika sudah ada tabel atau data penting, backup dahulu dan jangan jalankan ulang SQL sebelum diperiksa.
- Aplikasi saat ini memakai PHP native session berbasis file. Untuk stabilitas sesi saat aplikasi berjalan di beberapa instance, gunakan session store bersama (misalnya Redis) atau hosting PHP tradisional.
- Vercel Container Runtime masih beta dan berjalan sebagai container function. Periksa limit dan biaya paket Vercel.

## Referensi
- Aiven PHP PDO: https://aiven.io/docs/products/mysql/howto/connect-with-php
- Aiven TLS certificates: https://aiven.io/docs/platform/concepts/tls-ssl-certificates
- Vercel Container Runtime: https://vercel.com/docs/functions/runtimes/container

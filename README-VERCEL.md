# Tambahan deployment Vercel untuk Kopi Batin

Paket ini berisi file konfigurasi yang perlu ditambahkan atau diganti pada repository `SDM-Project`.

## Isi paket

- `Dockerfile.vercel`: menjalankan PHP 8.4 + FrankenPHP pada Vercel Container Runtime.
- `Caddyfile`: konfigurasi web server dan perlindungan file konfigurasi.
- `.dockerignore`: mengecualikan file lokal/rahasia dari image.
- `config/database.php`: versi koneksi PDO yang membaca Environment Variables Vercel.

## Cara memasang

1. Ekstrak isi ZIP ini ke folder utama repository `SDM-Project`.
2. Pastikan `Dockerfile.vercel`, `Caddyfile`, dan `.dockerignore` berada sejajar dengan `index.php`.
3. File `config/database.php` akan menggantikan file lama. Jika diminta, pilih **Replace**.
4. Commit dan push seluruh perubahan ke GitHub.
5. Di Vercel, buka Project Settings → Build and Deployment. Pastikan deployment menggunakan Container Runtime. `Dockerfile.vercel` disediakan agar Vercel memilih konfigurasi container.
6. Tambahkan Environment Variables berikut di Vercel → Settings → Environment Variables:

   - `DB_HOST` = hostname MySQL dari penyedia database
   - `DB_PORT` = port database (biasanya `3306`)
   - `DB_NAME` = nama database
   - `DB_USER` = username database
   - `DB_PASS` = password database

7. Pilih environment yang diperlukan (Production dan Preview bila digunakan), simpan, lalu lakukan Redeploy.

## Database

Vercel tidak menjalankan MySQL persisten di dalam container aplikasi. Buat database MySQL di penyedia eksternal yang mengizinkan koneksi dari aplikasi Vercel, lalu import `database.sql` dari repository ke database tersebut.

Jangan mengisi `DB_HOST` dengan `localhost`, karena itu menunjuk ke container aplikasi, bukan server database online.

Pastikan penyedia database mengizinkan koneksi jaringan dari Vercel. Jika penyedia mewajibkan IP allowlist, ikuti mekanisme koneksi jaringan yang disediakan penyedia tersebut.

## Catatan penting

- File `database.sql` tidak otomatis di-import oleh deployment. Import satu kali ke database online.
- Jangan pernah commit password database ke GitHub.
- PHP Session bawaan menyimpan session sebagai file lokal. Pada container/serverless, session lokal tidak dijamin tersedia pada instance berikutnya. Untuk penggunaan login multi-instance yang stabil, pindahkan session ke Redis atau penyimpanan bersama.
- Upload file ke filesystem lokal container juga tidak persisten. Gunakan object storage bila aplikasi membutuhkan upload.
- Setelah deploy, uji halaman utama, login, register, dashboard, transaksi, dan logout.
- Jika project Vercel sebelumnya menggunakan preset framework lain, ubah Framework Preset ke **Container** bila diperlukan.

## Referensi resmi

- https://vercel.com/kb/guide/deploy-php-on-vercel-with-docker
- https://vercel.com/docs/deployments
- https://frankenphp.dev/docs/

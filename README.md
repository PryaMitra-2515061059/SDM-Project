# Kopi Batin — Prototype PHP + MySQL
1. Salin folder ini ke `htdocs/kopi-batin` (XAMPP). Jalankan Apache dan MySQL.
2. Impor `database/schema.sql` lewat phpMyAdmin (membuat database `kopi_batin`, tabel, dan data contoh).
3. Sesuaikan `DB_USER`, `DB_PASS`, dan `BASE` di `inc.php` bila perlu.
4. Buka `http://localhost/kopi-batin/`
   - Admin: `admin@kopibatin.test` / `Kopi#12345`
   - Pembeli: `pembeli@kopibatin.test` / `Kopi#12345`
Tanpa XAMPP: `php -S localhost:8000` di folder ini, dengan `BASE` diisi `''`.
Dokumen kebutuhan: `docs/analisis-kebutuhan.md`

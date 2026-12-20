# Analisis Kebutuhan — Sistem Manajemen Pelanggan Kopi Batin

## A. Kebutuhan Fungsional (FR)
| ID | Kebutuhan | Aktor | Implementasi |
|----|-----------|-------|--------------|
| FR-01 | Pembeli dapat registrasi akun | Pembeli | `register.php`, tabel `users` |
| FR-02 | Login/logout berbasis peran (admin/pembeli) | Semua | `login.php`, `logout.php`, `need()` di `inc.php` |
| FR-03 | Kelola pelanggan (tambah, ubah, hapus, cari, urutkan) | Admin | `admin/pelanggan.php` |
| FR-04 | Mencatat transaksi pembelian | Admin | `admin/pelanggan.php` (aksi `trx`), tabel `transactions` |
| FR-05 | Melihat riwayat transaksi dengan filter periode/produk/kata kunci | Admin | `admin/riwayat.php` |
| FR-06 | Menghapus transaksi | Admin | `admin/riwayat.php` |
| FR-07 | Laporan: pendapatan, produk terlaris, pelanggan terbesar, tren harian | Admin | `admin/laporan.php` (SQL `SUM/COUNT/GROUP BY`) |
| FR-08 | Ekspor riwayat ke CSV | Admin | `admin/riwayat.php?export=1` |
| FR-09 | Pembeli melihat profil & riwayat belanja sendiri | Pembeli | `pembeli/dashboard.php` |
| FR-10 | Mengganti password | Admin | `admin/pengaturan.php` |

## B. Kebutuhan Non-Fungsional (NFR)
| ID | Kategori | Kebutuhan | Implementasi |
|----|----------|-----------|--------------|
| NFR-01 | Keamanan | Password tidak disimpan polos | `password_hash` (bcrypt) |
| NFR-02 | Keamanan | Tahan SQL injection | PDO prepared statement (`q()`) |
| NFR-03 | Keamanan | Tahan XSS | `e()` / `htmlspecialchars` pada semua output |
| NFR-04 | Keamanan | Tahan CSRF | token sesi `csrf_field()` / `csrf_check()` |
| NFR-05 | Keamanan | Otorisasi per peran (RBAC) | `need($role)` → HTTP 403 |
| NFR-06 | Keamanan | Anti brute-force, anti session fixation | batas 5 percobaan login/menit, `session_regenerate_id` |
| NFR-07 | Keamanan | Anti CSV/formula injection | `safe()` pada ekspor CSV |
| NFR-08 | Performa | Respons cepat untuk data besar | indeks `idx_user_date`, `idx_date`; paginasi 20 baris; agregasi di SQL |
| NFR-09 | Integritas data | Data konsisten | foreign key `ON DELETE CASCADE`, `CHECK (qty>0)`, `UNIQUE(email)` |
| NFR-10 | Auditabilitas | Aktivitas penting tercatat | tabel `activity_log`, fungsi `logact()` |
| NFR-11 | Kegunaan | Antarmuka responsif, berbahasa Indonesia, ada pesan umpan balik | `head()` (viewport, flash message) |
| NFR-12 | Portabilitas | Berjalan di XAMPP/LAMP | PHP ≥ 8.0, MySQL 8 / MariaDB 10.4+ |
| NFR-13 | Pemeliharaan | Kode modular dan konfigurasi terpusat | `inc.php` (koneksi, helper, layout) |
| NFR-14 | Lokalisasi | Waktu WIB, format Rupiah | `date_default_timezone_set`, `rupiah()` |

# Kopi Batin — PHP Native & MySQL

Website ini merupakan implementasi ulang dari repository DSM-Project-main dengan backend PHP Native dan database MySQL. Tidak menggunakan Node.js maupun Supabase.

## Kebutuhan
- PHP 8.0+ (disarankan 8.1+)
- MySQL 5.7+ atau MariaDB
- Apache (XAMPP/Laragon) atau PHP built-in server
- Ekstensi PDO MySQL aktif

## Instalasi dengan XAMPP
1. Ekstrak folder `kopi-batin-php` ke `C:\xampp\htdocs\`.
2. Jalankan Apache dan MySQL dari XAMPP Control Panel.
3. Buka `http://localhost/phpmyadmin`.
4. Pilih menu **Import**, lalu impor file `database.sql`.
5. Periksa `config/database.php`. Pengaturan bawaan untuk XAMPP: host `localhost`, database `kopi_batin`, user `root`, password kosong.
6. Buka `http://localhost/kopi-batin-php/`.

## Akun Admin Awal
- Email: `admin@kopibatin.test`
- Password: `Admin12345!`

Segera ganti password admin setelah login melalui menu **Pengaturan**.

## Fitur
- Landing page dan katalog menu berdasarkan kategori.
- Registrasi pelanggan dan login berbasis PHP Session.
- Password di-hash menggunakan `password_hash()` dan diverifikasi dengan `password_verify()`.
- Role admin dan pembeli.
- CRUD data pelanggan.
- Pencatatan, penghapusan, dan riwayat transaksi.
- Pencarian pelanggan dan filter tanggal transaksi.
- Ringkasan laporan pendapatan, transaksi, pelanggan aktif, produk, dan pelanggan dengan pembelian terbesar.
- Export data pelanggan ke CSV.
- Pengaturan nama usaha dan preferensi laporan.
- Profil pembeli dan riwayat pembeliannya.

## Struktur Folder
```
kopi-batin-php/
├── assets/
│   ├── app.js
│   └── style.css
├── config/
│   └── database.php
├── includes/
│   ├── footer.php
│   ├── functions.php
│   └── header.php
├── akun.php
├── admin.php
├── database.sql
├── index.php
├── login.php
├── logout.php
└── register.php
```

## Catatan
- Data pelanggan dan transaksi tersimpan di MySQL, bukan localStorage.
- Akun pembeli yang mendaftar otomatis memiliki data profil pelanggan.
- Penghapusan pelanggan akan menghapus transaksi terkait melalui foreign key `ON DELETE CASCADE`.
- Katalog menu saat ini merupakan data contoh yang ditulis di `index.php`; silakan sesuaikan dengan menu asli usaha.

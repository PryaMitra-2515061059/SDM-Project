# Rebranding Kopi Batin

Pembaruan ini menghapus identitas visual dan teks lama dari aplikasi, lalu menyelaraskan katalog contoh dengan kedai kopi Kopi Batin.

## Identitas usaha contoh

- Nama usaha: Kopi Batin
- Tagline: Kopi berkualitas, cerita di setiap cangkir
- Outlet: Kopi Batin - Outlet Utama
- Email outlet contoh: `outlet@kopibatin.id`
- Header struk: `KOPI BATIN`

Email tersebut adalah nilai contoh untuk aplikasi. Ganti melalui halaman Pengaturan dengan alamat email resmi yang benar-benar digunakan oleh usaha.

## Katalog contoh

1. Kopi Tubruk
2. Iced Americano
3. Cafe Latte
4. Cappuccino
5. Kopi Susu Gula Aren
6. Mocha Latte
7. Caramel Macchiato
8. Matcha Latte
9. Chocolate Cream
10. Extra Shot Espresso

Kategori: Espresso Based, Kopi Susu, Non-Kopi, dan Add-ons.

## Memperbarui database yang sudah berisi data lama

1. Buat backup database PostgreSQL terlebih dahulu.
2. Pastikan `backend/.env` lokal masih berisi `DATABASE_URL`, `DIRECT_URL`, dan `JWT_SECRET` yang benar. File rahasia ini sengaja tidak disertakan dalam ZIP.
3. Dari folder utama project, jalankan `npm run db:generate`.
4. Jika database sudah pernah diisi dengan katalog contoh lama, jalankan `npm run db:rebrand` satu kali. Script ini memperbarui pengaturan usaha, kategori, SKU/menu, gambar produk, bahan baku, resep, dan beberapa catatan pembelian/pergerakan stok contoh.
5. Periksa kembali jumlah stok dan satuan bahan baku sebelum dipakai untuk operasional sungguhan.

Jika database masih kosong, gunakan `npm run db:push` lalu `npm run db:seed` untuk membuat tabel dan mengisi data contoh baru. Tidak perlu menjalankan `db:rebrand` pada database kosong.

## Catatan keamanan dan data

- Jangan mengunggah `backend/.env` ke GitHub. ZIP ini hanya menyertakan `backend/.env.example`.
- Jika password database pernah masuk commit Git atau pernah dipublikasikan, ubah/rotasi password di provider database.
- Data akun demo menggunakan password awal `password123`; ganti password setelah login.
- Harga, resep, jumlah stok, nomor kontak, dan email contoh perlu disesuaikan dengan kondisi usaha sebenarnya sebelum digunakan secara operasional.

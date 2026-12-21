# Kopi Batin POS

Sistem Informasi Pengelolaan Pelanggan, Penjualan, Transaksi, Produk, Persediaan, Pembelian, dan Laporan Kopi Batin.

Project ini dibangun untuk operasional Kopi Batin:
- Frontend: React + Vite
- Backend: Node.js + Express REST API
- Database: PostgreSQL
- ORM: Prisma
- Deployment: Vercel (frontend + serverless API)

## Struktur
- `api/` - Vercel serverless API entrypoint
- `backend/` - Express API, Prisma schema, controllers, routes, services
- `frontend/` - React UI, pages, components, hooks
- `database/` - SQL migration dan seeder
- `docs/` - ERD dan dokumentasi API
- `vercel.json` - konfigurasi deployment

## Menjalankan lokal
Prasyarat: Node.js 20+, PostgreSQL.

1. Salin `backend/.env.example` menjadi `backend/.env`.
2. Isi `DATABASE_URL` dengan koneksi PostgreSQL milikmu.
3. Isi `JWT_SECRET` dengan secret acak yang kuat.
4. Instal dependency:
   `npm run install:all`
5. Generate Prisma:
   `npm run db:generate`
6. Buat tabel:
   `npm run db:push`
7. Isi data awal:
   `npm run db:seed`

Jika database sudah pernah diisi dengan katalog lama, jalankan `npm run db:rebrand` satu kali untuk memperbarui nama usaha, menu, kategori, bahan baku, resep, dan data demo menjadi Kopi Batin. Periksa kembali jumlah stok bahan baku karena satuan beberapa bahan telah disesuaikan untuk menu kopi.
8. Terminal pertama: `npm run dev:backend`
9. Terminal kedua: `npm run dev:frontend`

Frontend Vite berjalan pada port 5173, backend pada port 5000.

## Deployment Vercel
Import repository ke Vercel dengan Root Directory kosong (root repository).
Vercel menggunakan `vercel.json` untuk build frontend dan mengarahkan `/api/*` ke `api/index.js`.

Environment Variables Production yang wajib:
- `DATABASE_URL` = connection string PostgreSQL provider
- `JWT_SECRET` = secret acak minimal 32 karakter
- `JWT_EXPIRES_IN` = `24h`
- `NODE_ENV` = `production`
- `FRONTEND_URL` = domain Vercel frontend

Jangan gunakan URL MySQL Aiven pada `DATABASE_URL`: Prisma schema project ini menggunakan PostgreSQL.
Jika database Aiven yang dibuat sebelumnya adalah MySQL, database tersebut tidak kompatibel dengan schema ini. Buat PostgreSQL service (misalnya Aiven for PostgreSQL atau Supabase PostgreSQL) dan gunakan connection string PostgreSQL.

## Akun demo
Seeder membuat akun demo dengan password awal `password123`. Lihat email/username pada `backend/prisma/seed.js`.
Segera ubah password setelah login dan jangan gunakan akun demo untuk produksi.

## Catatan
- Periksa isi `backend/prisma/seed.js` sebelum menjalankan seeder pada database produksi.
- Upload file pada Vercel serverless filesystem tidak persisten; gunakan object storage untuk upload permanen.
- File `.env` tidak boleh di-commit.


## Customer Storefront (Tahap awal)
- Katalog publik tersedia di `/store` dan menjadi halaman awal bagi pengunjung yang belum login.
- Endpoint publik: `GET /api/public/menu`.
- Katalog hanya mengirim data aman untuk pelanggan (nama, deskripsi, gambar, harga, kategori, dan varian aktif).
- Keranjang sementara disimpan di browser (`localStorage`). Checkout masih meminta login dan akan disambungkan ke akun pelanggan serta pesanan online pada tahap berikutnya.



## Pemesanan Online Pelanggan
- `/store`: katalog publik.
- `/customer-login`: registrasi dan login pelanggan.
- `/checkout`: checkout pickup dan pilihan CASH, QRIS, atau TRANSFER.
- `/my-orders`: riwayat pesanan pelanggan.
- API publik: `GET /api/public/menu`, `GET /api/public/payment-methods`.
- API pelanggan: `POST /api/customer-auth/register`, `POST /api/customer-auth/login`, `GET /api/customer-auth/me`, `POST /api/customer-orders`, `GET /api/customer-orders/mine`.
- API petugas: `GET /api/customer-orders/admin/all`, `PATCH /api/customer-orders/admin/:id` (OWNER/ADMIN/KASIR).
- Pesanan online disimpan di tabel `online_orders` dan `online_order_items`, terpisah dari transaksi POS.
- Status pembayaran non-tunai harus diverifikasi petugas secara manual. Tidak ada integrasi payment gateway pada implementasi ini.

### Pembaruan database
Jalankan dari folder `backend`:
1. `npx prisma format`
2. `npx prisma db push`
3. `npx prisma generate`
Jangan jalankan seed ulang pada database produksi yang sudah berisi data tanpa membuat backup terlebih dahulu.

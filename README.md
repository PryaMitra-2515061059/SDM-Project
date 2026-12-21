# Kopi Batin POS

Sistem Informasi Pengelolaan Pelanggan, Penjualan, Transaksi, Produk, Persediaan, Pembelian, dan Laporan Kopi Batin.

Project ini dibangun untuk operasional Kopi Batin:
- Frontend: React + Vite
- Backend: Node.js + Express REST API
- Database: PostgreSQL
- ORM: Prisma
- Deployment: Vercel (frontend + serverless API)

## Anggota Kelompok
- Shinta Olivia               (2515061024)
- Daffarel Taufiqurrahman     (2515061028)
- Prya Mitra                  (2515061059)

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
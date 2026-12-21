# Integrasi Pesanan Online ke Riwayat Transaksi Utama

Saat pekerja menyelesaikan pesanan online, backend sekarang membuat satu transaksi POS menggunakan layanan transaksi yang sama dengan kasir. Dengan demikian detail transaksi, pembayaran, laporan, dashboard, dan pengurangan stok bahan mengikuti mekanisme POS yang sudah ada.

## Perubahan database

Field nullable dan unik `transactions.source_online_order_id` ditambahkan untuk menghubungkan transaksi POS dengan pesanan online asal dan mencegah pencatatan ganda.

Setelah memasang project, jalankan dari folder `backend`:

```bash
npx prisma validate
npx prisma db push
npx prisma generate
```

Pastikan database Supabase yang terhubung benar dan backup tersedia sebelum `db push`.

## Alur operasional

1. Pekerja mengubah status pembayaran menjadi `PAID` setelah pembayaran benar-benar diterima/dikonfirmasi.
2. Pekerja menekan **Selesaikan Pesanan**.
3. Backend membuat transaksi POS dari item pesanan online, mencatat pekerja yang menyelesaikan, dan menjalankan pengurangan stok bahan melalui layanan transaksi POS.
4. Pesanan online diubah menjadi `COMPLETED` dan tidak lagi tampil pada daftar pesanan aktif.
5. Riwayat pelanggan tetap menampilkan pesanan selesai; transaksi juga muncul pada riwayat transaksi POS dan agregat dashboard/laporan yang membaca tabel `transactions`.

Pesanan dengan pembayaran `PENDING` atau `FAILED` tidak dapat diselesaikan. Untuk pembayaran tunai, pekerja perlu mengonfirmasi pembayaran menjadi `PAID` setelah menerima uang.

import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { RefreshCw, ShoppingBag } from 'lucide-react';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
const money = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
const labels = {
  WAITING_CONFIRMATION: 'Menunggu konfirmasi', PROCESSING: 'Sedang diproses', READY: 'Siap diambil',
  COMPLETED: 'Selesai', CANCELLED: 'Dibatalkan', PENDING: 'Menunggu pembayaran', PAID: 'Sudah dibayar', FAILED: 'Pembayaran gagal',
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const loadOrders = useCallback(async () => {
    const token = localStorage.getItem('kopibatin_customer_token');
    if (!token) { setError('Silakan login untuk melihat riwayat pesanan.'); setLoading(false); return; }
    setLoading(true); setError('');
    try {
      const response = await axios.get(`${baseURL}/customer-orders/mine`, { headers: { Authorization: `Bearer ${token}` } });
      const payload = response.data?.data;
      setOrders(Array.isArray(payload) ? payload : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Riwayat pesanan belum dapat dimuat. Periksa koneksi atau login kembali.');
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { loadOrders(); }, [loadOrders]);

  return <main className="min-h-screen bg-[#F7F5F1] px-5 py-10 text-[#302820]">
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between gap-3">
        <Link to="/store" className="text-sm font-bold text-[#806B58]">← Kembali ke menu</Link>
        <button onClick={loadOrders} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-[#E3D9CE] bg-white px-3 py-2 text-sm font-bold disabled:opacity-50"><RefreshCw size={15} className={loading ? 'animate-spin' : ''}/> Muat ulang</button>
      </div>
      <h1 className="mt-5 text-3xl font-black">Pesanan Saya</h1>
      <p className="mt-1 text-sm text-[#81766D]">Daftar pesanan yang dibuat menggunakan akun pelanggan ini.</p>
      {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {loading ? <p className="mt-8 text-center text-sm text-[#81766D]">Memuat riwayat pesanan...</p> : <div className="mt-6 space-y-4">
        {orders.map(order => <article key={order.id} className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex flex-wrap justify-between gap-2"><div><p className="text-xs text-[#81766D]">Nomor pesanan</p><b>{order.orderNumber}</b></div><b>{money(order.totalAmount)}</b></div>
          <p className="mt-2 text-xs text-[#81766D]">{new Date(order.createdAt).toLocaleString('id-ID')}</p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-[#F1EAE2] px-3 py-1">{labels[order.orderStatus] || order.orderStatus}</span><span className="rounded-full bg-[#F1EAE2] px-3 py-1">{labels[order.paymentStatus] || order.paymentStatus}</span><span className="rounded-full bg-[#F1EAE2] px-3 py-1">{order.paymentMethod}</span></div>
          <div className="mt-4 border-t border-[#EEE7DF] pt-3"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#806B58]">Detail produk</p><div className="space-y-2 text-sm">{(order.items || []).map(item => <div key={item.id} className="flex justify-between gap-3"><span>{item.productNameSnapshot} × {item.quantity}</span><b>{money(item.subtotal)}</b></div>)}</div></div>
        </article>)}
        {!orders.length && !error && <div className="rounded-2xl bg-white p-10 text-center"><ShoppingBag className="mx-auto mb-3 text-[#9A8068]"/><p className="font-bold">Belum ada pesanan</p><p className="mt-1 text-sm text-[#81766D]">Pesanan yang berhasil dibuat akan muncul di halaman ini.</p><Link to="/store" className="mt-4 inline-block rounded-xl bg-[#49382D] px-5 py-3 text-sm font-bold text-white">Pilih menu</Link></div>}
      </div>}
    </div>
  </main>;
}

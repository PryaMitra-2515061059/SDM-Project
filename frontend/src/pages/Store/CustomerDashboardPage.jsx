import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Coffee, LogOut, RefreshCw, ShoppingBag, UserRound, ArrowLeft, Clock3 } from 'lucide-react';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
const money = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
const labels = {
  WAITING_CONFIRMATION: 'Menunggu konfirmasi', PROCESSING: 'Sedang diproses', READY: 'Siap diambil',
  COMPLETED: 'Selesai', CANCELLED: 'Dibatalkan', PENDING: 'Menunggu pembayaran', PAID: 'Sudah dibayar', FAILED: 'Pembayaran gagal',
};

export default function CustomerDashboardPage() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kopibatin_customer') || 'null'); } catch { return null; }
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const logout = () => {
    localStorage.removeItem('kopibatin_customer_token');
    localStorage.removeItem('kopibatin_customer');
    navigate('/store', { replace: true });
  };

  const loadDashboard = useCallback(async () => {
    const token = localStorage.getItem('kopibatin_customer_token');
    if (!token) { navigate('/customer-login', { replace: true }); return; }
    setLoading(true); setError('');
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [profileResponse, ordersResponse] = await Promise.all([
        axios.get(`${baseURL}/customer-auth/me`, { headers }),
        axios.get(`${baseURL}/customer-orders/mine`, { headers }),
      ]);
      const profile = profileResponse.data?.data?.customer || profileResponse.data?.data;
      if (profile) {
        setCustomer(profile);
        localStorage.setItem('kopibatin_customer', JSON.stringify(profile));
      }
      const payload = ordersResponse.data?.data;
      setOrders(Array.isArray(payload) ? payload : []);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem('kopibatin_customer_token');
        localStorage.removeItem('kopibatin_customer');
        navigate('/customer-login', { replace: true });
        return;
      }
      setError(err.response?.data?.message || 'Dashboard belum dapat dimuat. Periksa koneksi lalu coba lagi.');
    } finally { setLoading(false); }
  }, [navigate]);

  useEffect(() => { loadDashboard(); }, [loadDashboard]);

  return <main className="min-h-screen bg-[#F7F5F1] text-[#302820]">
    <header className="border-b border-[#E8E0D6] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4">
        <Link to="/store" className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#49382D] text-white"><Coffee size={21}/></div><div><p className="font-black">Kopi Batin</p><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#9A8068]">Dashboard Pelanggan</p></div></Link>
        <div className="flex items-center gap-2"><Link to="/store" className="hidden rounded-xl border border-[#E3D9CE] px-3 py-2 text-sm font-bold text-[#49382D] sm:inline-flex"><ArrowLeft size={15} className="mr-1"/> Katalog</Link><button onClick={logout} className="inline-flex items-center gap-2 rounded-xl bg-[#49382D] px-3 py-2 text-sm font-bold text-white"><LogOut size={15}/> Keluar</button></div>
      </div>
    </header>
    <div className="mx-auto max-w-6xl px-5 py-8">
      <section className="rounded-3xl bg-gradient-to-r from-[#49382D] to-[#76533D] p-6 text-white shadow-sm md:p-9">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-[#E6C9A8]">Area pelanggan</p>
        <h1 className="mt-2 text-3xl font-black md:text-4xl">Halo, {customer?.fullName || customer?.name || 'Pelanggan'}!</h1>
        <p className="mt-2 text-sm text-[#F3E9DF]">Selamat datang di dashboard pelanggan Kopi Batin.</p>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-[.85fr_1.6fr]">
        <section className="h-fit rounded-2xl border border-[#E8E0D6] bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2"><UserRound className="text-[#9A8068]" size={19}/><h2 className="font-black">Profil Saya</h2></div>
          <div className="mt-5 space-y-4 text-sm">
            <div><p className="text-xs text-[#9A8068]">Nama lengkap</p><p className="mt-1 font-bold">{customer?.fullName || customer?.name || '-'}</p></div>
            <div><p className="text-xs text-[#9A8068]">Email</p><p className="mt-1 break-all font-semibold">{customer?.email || '-'}</p></div>
            <div><p className="text-xs text-[#9A8068]">Nomor HP</p><p className="mt-1 font-semibold">{customer?.phone || '-'}</p></div>
          </div>
          <Link to="/store" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#49382D] px-4 py-3 text-sm font-extrabold text-white"><ShoppingBag size={16}/> Mulai belanja</Link>
        </section>

        <section className="rounded-2xl border border-[#E8E0D6] bg-white p-5 shadow-sm md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><div className="flex items-center gap-2"><Clock3 className="text-[#9A8068]" size={19}/><h2 className="text-xl font-black">Riwayat Transaksi</h2></div><p className="mt-1 text-sm text-[#81766D]">Pesanan yang dibuat melalui akun kamu.</p></div><button onClick={loadDashboard} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-[#E3D9CE] px-3 py-2 text-xs font-bold disabled:opacity-50"><RefreshCw size={14} className={loading ? 'animate-spin' : ''}/> Muat ulang</button></div>
          {error && <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
          {loading ? <p className="py-12 text-center text-sm text-[#81766D]">Memuat transaksi...</p> : <div className="mt-5 space-y-4">
            {orders.map(order => <article key={order.id} className="rounded-xl border border-[#EEE7DF] p-4">
              <div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-[11px] text-[#81766D]">Nomor pesanan</p><p className="font-extrabold">{order.orderNumber}</p><p className="mt-1 text-xs text-[#81766D]">{order.createdAt ? new Date(order.createdAt).toLocaleString('id-ID') : '-'}</p></div><p className="font-black text-[#49382D]">{money(order.totalAmount)}</p></div>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold"><span className="rounded-full bg-[#F1EAE2] px-3 py-1">{labels[order.orderStatus] || order.orderStatus}</span><span className="rounded-full bg-[#F1EAE2] px-3 py-1">{labels[order.paymentStatus] || order.paymentStatus}</span><span className="rounded-full bg-[#F1EAE2] px-3 py-1">{order.paymentMethod}</span></div>
              <div className="mt-3 border-t border-[#EEE7DF] pt-3"><p className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-[#806B58]">Detail produk</p><div className="space-y-2 text-sm">{(order.items || []).map(item => <div key={item.id} className="flex justify-between gap-3"><span>{item.productNameSnapshot} × {item.quantity}</span><b>{money(item.subtotal)}</b></div>)}</div></div>
            </article>)}
            {!orders.length && !error && <div className="rounded-xl bg-[#FAF8F5] px-5 py-12 text-center"><ShoppingBag className="mx-auto mb-3 text-[#9A8068]"/><p className="font-bold">Belum ada transaksi</p><p className="mt-1 text-sm text-[#81766D]">Pesanan yang berhasil kamu checkout akan tampil di sini.</p><Link to="/store" className="mt-4 inline-flex rounded-xl bg-[#49382D] px-5 py-3 text-sm font-bold text-white">Pilih menu</Link></div>}
          </div>}
        </section>
      </div>
    </div>
  </main>;
}

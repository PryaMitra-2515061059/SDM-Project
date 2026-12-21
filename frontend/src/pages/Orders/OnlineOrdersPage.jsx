import React, { useCallback, useEffect, useState } from 'react';
import api from '../../services/api';
import { RefreshCw, ClipboardList, CheckCircle2 } from 'lucide-react';

const money = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value || 0));
const orderLabels = { WAITING_CONFIRMATION: 'Menunggu konfirmasi', PROCESSING: 'Diproses', READY: 'Siap diambil', COMPLETED: 'Selesai', CANCELLED: 'Dibatalkan' };
const paymentLabels = { PENDING: 'Menunggu', PAID: 'Dibayar', FAILED: 'Gagal' };
const orderStatusHint = status => status === 'READY' ? 'Pesanan siap diambil pelanggan.' : status === 'CANCELLED' ? 'Pesanan dibatalkan.' : 'Selesaikan setelah pesanan sudah diserahkan kepada pelanggan.';

export default function OnlineOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(null);
  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { const response = await api.get('/customer-orders/admin/all', { noCache: true }); setOrders(Array.isArray(response.data?.data) ? response.data.data : []); }
    catch (err) { setError(err.response?.data?.message || 'Pesanan online gagal dimuat. Pastikan akun memiliki akses Owner, Admin, atau Kasir.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  const update = async (order, changes) => {
    setSaving(order.id); setError('');
    try { await api.patch(`/customer-orders/admin/${order.id}`, changes); await load(); }
    catch (err) { setError(err.response?.data?.message || 'Status pesanan gagal diperbarui.'); }
    finally { setSaving(null); }
  };

  return <div className="space-y-6">
    <div className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="text-2xl font-extrabold text-stone-800">Pesanan Online</h1><p className="mt-1 text-sm text-stone-500">Kelola pesanan aktif pelanggan. Pesanan yang diselesaikan akan dipindahkan dari daftar ini dan tetap tersimpan di riwayat pelanggan.</p></div><button onClick={load} disabled={loading} className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-bold text-stone-700 disabled:opacity-50"><RefreshCw size={16} className={loading ? 'animate-spin' : ''}/> Muat ulang</button></div>
    {error && <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
    {loading ? <div className="rounded-2xl bg-white p-10 text-center text-sm text-stone-500">Memuat pesanan online...</div> : !orders.length ? <div className="rounded-2xl border border-stone-100 bg-white p-12 text-center"><ClipboardList className="mx-auto mb-3 text-stone-400" size={34}/><p className="font-bold text-stone-700">Belum ada pesanan online</p><p className="mt-1 text-sm text-stone-500">Pesanan pelanggan yang berhasil disimpan akan muncul di sini.</p></div> : <div className="space-y-4">{orders.map(order => <article key={order.id} className="rounded-2xl border border-stone-100 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-stone-500">{new Date(order.createdAt).toLocaleString('id-ID')}</p><h2 className="mt-1 font-extrabold text-stone-800">{order.orderNumber}</h2><p className="mt-1 text-sm text-stone-600">{order.customer?.fullName || order.pickupName} · {order.customer?.phone || order.pickupPhone}</p><p className="text-xs text-stone-500">{order.customer?.email || ''}</p></div><div className="text-right"><p className="text-lg font-extrabold text-stone-800">{money(order.totalAmount)}</p><p className="text-xs text-stone-500">{order.paymentMethod}</p></div></div>
      <div className="mt-4 rounded-xl bg-stone-50 p-4"><p className="mb-2 text-xs font-bold uppercase tracking-wide text-stone-500">Produk dipesan</p><div className="space-y-2">{(order.items || []).map(item => <div key={item.id} className="flex justify-between gap-3 text-sm"><span>{item.productNameSnapshot} × {item.quantity}</span><b>{money(item.subtotal)}</b></div>)}</div></div>
      {order.customerNote && <p className="mt-3 text-sm text-stone-600"><b>Catatan:</b> {order.customerNote}</p>}
      {order.paymentReference && <p className="mt-1 text-sm text-stone-600"><b>Referensi transfer:</b> {order.paymentReference}</p>}
      <div className="mt-4 grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold text-stone-600">Status pesanan<select disabled={saving===order.id} value={order.orderStatus} onChange={e=>update(order,{orderStatus:e.target.value})} className="mt-1 block w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm font-medium"><option value="WAITING_CONFIRMATION">Menunggu konfirmasi</option><option value="PROCESSING">Diproses</option><option value="READY">Siap diambil</option><option value="COMPLETED">Selesai</option><option value="CANCELLED">Dibatalkan</option></select></label><label className="text-xs font-bold text-stone-600">Status pembayaran<select disabled={saving===order.id} value={order.paymentStatus} onChange={e=>update(order,{paymentStatus:e.target.value})} className="mt-1 block w-full rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm font-medium"><option value="PENDING">Menunggu pembayaran</option><option value="PAID">Sudah dibayar</option><option value="FAILED">Pembayaran gagal</option></select></label></div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
        <p className="text-xs text-stone-500">{orderStatusHint(order.orderStatus)}</p>
        <button type="button" disabled={saving===order.id || order.orderStatus==='COMPLETED'} onClick={()=>update(order,{orderStatus:'COMPLETED'})} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50">
          <CheckCircle2 size={16}/>{saving===order.id ? 'Menyimpan...' : 'Selesaikan Pesanan'}
        </button>
      </div>
      {saving===order.id && <p className="mt-2 text-xs text-stone-500">Menyimpan perubahan...</p>}
    </article>)}</div>}
  </div>;
}

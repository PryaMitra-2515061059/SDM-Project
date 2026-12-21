import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Coffee, CreditCard, Banknote, QrCode, CheckCircle2 } from 'lucide-react';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
const rupiah = v => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(v||0));
export default function CheckoutPage() {
  const navigate=useNavigate();
  const [customer,setCustomer]=useState(()=>{try{return JSON.parse(localStorage.getItem('kopibatin_customer')||'null')}catch{return null}});
  const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('kopibatin_cart')||'[]')}catch{return []}});
  const [methods,setMethods]=useState([]);
  const [form,setForm]=useState({pickupName:'',pickupPhone:'',paymentMethod:'CASH',customerNote:'',paymentReference:''});
  const [loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[result,setResult]=useState(null);
  const total=useMemo(()=>cart.reduce((s,i)=>s+Number(i.price)*i.quantity,0),[cart]);
  useEffect(()=>{
    const token=localStorage.getItem('kopibatin_customer_token');
    if(!token){navigate('/customer-login?next=checkout');return;}
    const headers={Authorization:`Bearer ${token}`};
    Promise.all([axios.get(`${baseURL}/customer-auth/me`,{headers}),axios.get(`${baseURL}/public/payment-methods`)])
      .then(([me,pay])=>{setCustomer(me.data.data.customer);localStorage.setItem('kopibatin_customer',JSON.stringify(me.data.data.customer));setForm(f=>({...f,pickupName:me.data.data.customer.fullName,pickupPhone:me.data.data.customer.phone}));setMethods(pay.data.data.methods||[]);})
      .catch(()=>{localStorage.removeItem('kopibatin_customer_token');localStorage.removeItem('kopibatin_customer');navigate('/customer-login?next=checkout');})
      .finally(()=>setLoading(false));
  },[navigate]);
  const submit=async e=>{
    e.preventDefault();setError('');
    if(!cart.length){setError('Keranjang kosong.');return;}
    if(!form.pickupName.trim()||!form.pickupPhone.trim()){setError('Nama dan nomor HP wajib diisi.');return;}
    setBusy(true);
    try{
      const token=localStorage.getItem('kopibatin_customer_token');
      const {data}=await axios.post(`${baseURL}/customer-orders`,{
        items:cart.map(i=>({productId:i.productId,quantity:i.quantity})),
        pickupName:form.pickupName,pickupPhone:form.pickupPhone,
        paymentMethod:form.paymentMethod,customerNote:form.customerNote,
        paymentReference:form.paymentReference
      },{headers:{Authorization:`Bearer ${token}`}});
      setResult(data.data);localStorage.removeItem('kopibatin_cart');setCart([]);
    }catch(err){setError(err.response?.data?.message||'Pesanan gagal dibuat. Periksa koneksi dan coba lagi.');}
    finally{setBusy(false);}
  };
  if(loading)return <div className="min-h-screen grid place-items-center bg-[#F7F5F1]">Memuat checkout...</div>;
  if(result)return <main className="min-h-screen bg-[#F7F5F1] px-5 py-12 text-[#302820]"><div className="mx-auto max-w-xl rounded-3xl bg-white p-8 text-center shadow-sm"><CheckCircle2 size={54} className="mx-auto text-green-700"/><h1 className="mt-4 text-2xl font-black">Pesanan berhasil dibuat!</h1><p className="mt-2 text-sm text-[#81766D]">Nomor pesanan</p><p className="mt-1 text-xl font-black">{result.orderNumber}</p><p className="mt-4 text-sm">Total: <b>{rupiah(result.totalAmount)}</b></p><div className="mt-5 rounded-2xl bg-[#F7F5F1] p-4 text-left text-sm leading-6"><b>Status pembayaran: Menunggu</b><p>{result.paymentMethod==='CASH'?'Silakan lakukan pembayaran tunai saat mengambil pesanan di outlet.':result.paymentMethod==='QRIS'?'Pembayaran QRIS akan dikonfirmasi oleh outlet. Hubungi outlet untuk memperoleh QRIS resmi sebelum membayar.':'Catatan transfer telah tersimpan. Outlet akan melakukan konfirmasi pembayaran.'}</p><p className="mt-2">Status pesanan: Menunggu konfirmasi outlet.</p></div><button onClick={()=>navigate('/my-orders')} className="mt-6 w-full rounded-xl bg-[#49382D] px-5 py-3 font-bold text-white">Lihat pesanan saya</button><Link to="/store" className="mt-4 inline-block text-sm font-bold text-[#806B58]">Kembali ke menu</Link></div></main>;
  return <main className="min-h-screen bg-[#F7F5F1] px-5 py-8 text-[#302820]"><div className="mx-auto max-w-5xl"><Link to="/store" className="inline-flex items-center gap-2 text-sm font-bold text-[#806B58]"><ArrowLeft size={16}/> Kembali ke menu</Link><div className="mt-6 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#49382D] text-white"><Coffee/></div><div><h1 className="text-2xl font-black">Checkout Kopi Batin</h1><p className="text-xs text-[#81766D]">Halo, {customer?.fullName||'Pelanggan'}</p></div></div>
    <form onSubmit={submit} className="mt-7 grid gap-6 lg:grid-cols-[1.2fr_.8fr]"><section className="space-y-5">
      <div className="rounded-2xl bg-white p-6"><h2 className="text-lg font-black">Informasi pengambilan</h2><p className="mt-1 text-xs text-[#81766D]">Pesanan hanya tersedia untuk diambil langsung di outlet.</p><div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Nama pengambil<input required value={form.pickupName} onChange={e=>setForm({...form,pickupName:e.target.value})} className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3"/></label><label className="text-sm font-semibold">Nomor HP<input required value={form.pickupPhone} onChange={e=>setForm({...form,pickupPhone:e.target.value})} className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3"/></label></div><label className="mt-4 block text-sm font-semibold">Catatan pesanan (opsional)<textarea value={form.customerNote} onChange={e=>setForm({...form,customerNote:e.target.value})} rows="3" className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3"/></label></div>
      <div className="rounded-2xl bg-white p-6"><h2 className="text-lg font-black">Metode pembayaran</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{[{id:'CASH',label:'Tunai saat pickup',icon:Banknote},{id:'QRIS',label:'QRIS',icon:QrCode},{id:'TRANSFER',label:'Transfer bank',icon:CreditCard}].map(m=><button type="button" key={m.id} onClick={()=>setForm({...form,paymentMethod:m.id})} className={`rounded-xl border p-4 text-left ${form.paymentMethod===m.id?'border-[#49382D] bg-[#F7F5F1] ring-1 ring-[#49382D]':'border-[#E3D9CE]'}`}><m.icon className="mb-3 text-[#806B58]"/><span className="text-sm font-bold">{m.label}</span></button>)}</div>
        {form.paymentMethod==='QRIS'&&<div className="mt-4 rounded-xl bg-[#F7F5F1] p-4 text-sm leading-6"><b>Petunjuk QRIS</b>{methods.find(m=>m.code==='QRIS')?.qrisImageUrl&&<img src={methods.find(m=>m.code==='QRIS').qrisImageUrl} alt="QRIS Kopi Batin" className="mx-auto my-3 max-h-64 rounded-xl bg-white p-2"/>}<p>Pesanan akan tersimpan dengan status menunggu pembayaran. Jika kode QRIS belum ditampilkan, hubungi outlet untuk memperoleh kode QRIS resmi. Status pembayaran akan dikonfirmasi petugas.</p></div>}
        {form.paymentMethod==='TRANSFER'&&<div className="mt-4"><label className="text-sm font-semibold">Catatan / referensi transfer<input required value={form.paymentReference} onChange={e=>setForm({...form,paymentReference:e.target.value})} placeholder="Masukkan catatan atau referensi transfer" className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3"/></label><p className="mt-2 text-xs text-[#81766D]">Nomor rekening tujuan perlu dikonfirmasi langsung ke outlet. Jangan transfer ke rekening yang belum diverifikasi.</p></div>}
      </div>
    </section><aside className="h-fit rounded-2xl bg-white p-6"><h2 className="text-lg font-black">Ringkasan pesanan</h2><div className="mt-4 space-y-3">{cart.map(i=><div key={i.productId} className="flex justify-between gap-3 text-sm"><span>{i.name} × {i.quantity}</span><b>{rupiah(i.price*i.quantity)}</b></div>)}</div><div className="my-5 border-t border-dashed border-[#D8CFC5]"/><div className="flex justify-between text-base font-black"><span>Total</span><span>{rupiah(total)}</span></div>{error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}<button disabled={busy||!cart.length} className="mt-5 w-full rounded-xl bg-[#49382D] px-5 py-3.5 text-sm font-extrabold text-white disabled:opacity-50">{busy?'Menyimpan pesanan...':'Buat pesanan'}</button><p className="mt-3 text-center text-[10px] leading-5 text-[#81766D]">Pesanan menunggu konfirmasi outlet. Pembayaran non-tunai belum terverifikasi otomatis.</p></aside></form></div></main>;
}

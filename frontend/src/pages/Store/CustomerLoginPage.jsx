import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Coffee, ArrowLeft } from 'lucide-react';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
export default function CustomerLoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [register, setRegister] = useState(false);
  const [form, setForm] = useState({ fullName:'', email:'', phone:'', password:'' });
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      const { data } = await axios.post(`${baseURL}/customer-auth/${register?'register':'login'}`, form);
      localStorage.setItem('kopibatin_customer_token', data.data.token);
      localStorage.setItem('kopibatin_customer', JSON.stringify(data.data.customer));
      const next = searchParams.get('next');
      navigate(next === 'checkout' ? '/checkout' : '/customer-dashboard', { replace: true });
    } catch (err) { setError(err.response?.data?.message || 'Tidak dapat memproses akun. Coba kembali.'); }
    finally { setBusy(false); }
  };
  return <main className="min-h-screen bg-[#F7F5F1] px-5 py-10 text-[#302820]">
    <div className="mx-auto max-w-md"><Link to="/store" className="inline-flex items-center gap-2 text-sm font-semibold text-[#806B58]"><ArrowLeft size={16}/> Kembali ke menu</Link>
      <div className="mt-8 rounded-3xl border border-[#E8E0D6] bg-white p-7 shadow-sm">
        <div className="mb-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#49382D] text-white"><Coffee/></div><div><p className="text-xl font-black">Kopi Batin</p><p className="text-xs text-[#9A8068]">Akun pelanggan</p></div></div>
        <h1 className="text-2xl font-black">{register?'Buat akun pelanggan':'Selamat datang kembali'}</h1><p className="mt-2 text-sm text-[#81766D]">{register?'Daftar untuk melanjutkan pemesanan.':'Masuk untuk melanjutkan checkout.'}</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {register&&<><label className="block text-sm font-semibold">Nama lengkap<input required name="fullName" value={form.fullName} onChange={update} className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3 outline-none focus:border-[#9A8068]"/></label><label className="block text-sm font-semibold">Nomor HP<input required name="phone" value={form.phone} onChange={update} className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3 outline-none focus:border-[#9A8068]"/></label></>}
          <label className="block text-sm font-semibold">Email<input required type="email" name="email" value={form.email} onChange={update} className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3 outline-none focus:border-[#9A8068]"/></label>
          <label className="block text-sm font-semibold">Password<input required type="password" minLength={register?8:1} name="password" value={form.password} onChange={update} className="mt-1.5 w-full rounded-xl border border-[#E3D9CE] px-4 py-3 outline-none focus:border-[#9A8068]"/>{register&&<span className="mt-1 block text-xs font-normal text-[#81766D]">Minimal 8 karakter.</span>}</label>
          {error&&<p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-[#49382D] px-5 py-3.5 text-sm font-extrabold text-white disabled:opacity-50">{busy?'Memproses...':register?'Daftar akun':'Masuk'}</button>
        </form>
        <p className="mt-5 text-center text-sm text-[#81766D]">{register?'Sudah punya akun?':'Belum punya akun?'} <button onClick={()=>{setRegister(!register);setError('');}} className="font-extrabold text-[#49382D]">{register?'Masuk':'Daftar sekarang'}</button></p>
      </div>
    </div>
  </main>;
}

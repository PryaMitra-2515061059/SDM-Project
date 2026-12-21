import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, CupSoda, Sparkles } from 'lucide-react';
import { useAuth, getDefaultRouteForRole } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { extractErrorMessage } from '../../services/api';

const SHOW_DEMO_ACCOUNTS =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_DEMO_LOGIN === 'true';

const DEMO_ACCOUNTS = [
  { label: 'Owner', id: 'owner@kopibatin.id', pass: 'password123' },
  { label: 'Admin', id: 'admin@kopibatin.id', pass: 'password123' },
  { label: 'Kasir', id: 'kasir@kopibatin.id', pass: 'password123' },
  { label: 'Pengelola Stok', id: 'stok@kopibatin.id', pass: 'password123' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showResetHint, setShowResetHint] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!identifier.trim() || !password) {
      setErrorMsg('Silakan masukkan username/email dan password Anda.');
      return;
    }

    setSubmitting(true);
    try {
      const loggedUser = await login(identifier.trim(), password, rememberMe);
      showToast(`Selamat datang kembali, ${loggedUser.fullName}!`, 'success');
      navigate(getDefaultRouteForRole(loggedUser.role), { replace: true });
    } catch (err) {
      setErrorMsg(extractErrorMessage(err, 'Gagal melakukan autentikasi. Periksa kredensial Anda.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F5F1] flex items-center justify-center px-4 py-8 sm:px-6">
      <section className="w-full max-w-5xl overflow-hidden rounded-[28px] border border-[#EAE5DD] bg-white shadow-[0_24px_70px_rgba(53,42,31,0.10)] grid lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-between bg-[#F1EDE6] p-10 xl:p-14">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#49382D] text-white flex items-center justify-center">
              <CupSoda className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-tight text-[#302820]">Kopi Batin</p>
              <p className="text-xs text-[#8A7C6D]">Point of Sale & Management</p>
            </div>
          </div>

          <div className="py-10">
            <div className="mx-auto mb-8 flex h-64 w-64 items-center justify-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgba(73,56,45,0.06)]">
              <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full border border-[#E8E0D5] bg-[#FAF8F4]">
                <CupSoda className="h-16 w-16 text-[#795B43]" strokeWidth={1.25} />
                <span className="mt-3 text-xs font-semibold tracking-[0.24em] text-[#8A7C6D]">KOPI BATIN</span>
              </div>
            </div>
            <p className="text-center text-2xl font-bold leading-snug text-[#302820]">Kelola kedai dengan lebih sederhana.</p>
            <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-[#817568]">Satu tempat untuk mengelola penjualan, produk, persediaan, dan aktivitas operasional Kopi Batin.</p>
          </div>

          <p className="text-xs text-[#9A8F82]">Sistem Informasi Kopi Batin</p>
        </div>

        <div className="flex items-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#49382D] text-white">
                <CupSoda className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold tracking-tight text-[#302820]">Kopi Batin</p>
                <p className="text-xs text-[#8A7C6D]">Point of Sale & Management</p>
              </div>
            </div>

            <div className="mb-7">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A8068]">Selamat datang</p>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#302820]">Masuk ke akun Anda</h1>
              <p className="mt-2 text-sm leading-6 text-[#817568]">Gunakan akun Kopi Batin untuk melanjutkan ke dashboard.</p>
            </div>

            {errorMsg && (
              <div role="alert" aria-live="assertive" className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-semibold text-rose-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="login-identifier" className="mb-2 block text-sm font-semibold text-[#51463B]">Email atau Username</label>
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="nama@kopibatin.id atau username"
                  autoComplete="username"
                  className="w-full rounded-xl border border-[#E5DED4] bg-[#FCFBF9] px-4 py-3.5 text-sm text-[#302820] placeholder:text-[#B0A69A] transition focus:border-[#8A6C50] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#8A6C50]/10"
                />
              </div>

              <div>
                <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-[#51463B]">Password</label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password Anda"
                    autoComplete="current-password"
                    className="w-full rounded-xl border border-[#E5DED4] bg-[#FCFBF9] py-3.5 pl-4 pr-12 text-sm text-[#302820] placeholder:text-[#B0A69A] transition focus:border-[#8A6C50] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#8A6C50]/10"
                  />
                  <button type="button" onClick={() => setShowPassword((s) => !s)} aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'} aria-pressed={showPassword} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#928579] transition hover:bg-[#F1EDE6] hover:text-[#49382D]">
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 text-xs">
                <label htmlFor="login-remember" className="inline-flex cursor-pointer select-none items-center gap-2 font-medium text-[#75695D]">
                  <input id="login-remember" type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="h-4 w-4 rounded border-[#D8CFC3] accent-[#49382D] focus:ring-[#8A6C50]" />
                  Ingat saya
                </label>
                <button type="button" onClick={() => setShowResetHint((v) => !v)} className="font-semibold text-[#795B43] transition hover:text-[#49382D]">Lupa password?</button>
              </div>

              {showResetHint && (
                <div className="space-y-1 rounded-xl border border-[#E9E1D6] bg-[#F7F5F1] p-3.5 text-[11px] leading-5 text-[#695D51]">
                  <p><strong>Kasir, Admin & Pengelola Stok:</strong> Hubungi <strong>Owner</strong> atau <strong>Admin</strong> outlet untuk mengatur ulang password melalui menu <em>Karyawan & Pengguna</em>.</p>
                  <p><strong>Owner:</strong> Jika lupa password akun utama, jalankan ulang <code className="rounded bg-white px-1 py-0.5">npm run db:seed</code> atau perbarui <code className="rounded bg-white px-1 py-0.5">password_hash</code> pada tabel <code className="rounded bg-white px-1 py-0.5">users</code>.</p>
                </div>
              )}

              <button type="submit" disabled={submitting} className="w-full rounded-xl bg-[#49382D] py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#352820] focus:outline-none focus:ring-4 focus:ring-[#8A6C50]/20 disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? 'Memverifikasi Kredensial...' : 'Masuk ke Kopi Batin'}
              </button>
            </form>

            {SHOW_DEMO_ACCOUNTS && (
              <div className="mt-7 border-t border-[#EEE9E2] pt-5">
                <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#928579]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9A8068]" />
                  Akun demo (mode pengembangan)
                </p>
                <div className="flex flex-wrap gap-2">
                  {DEMO_ACCOUNTS.map((acc) => (
                    <button key={acc.label} type="button" onClick={() => { setIdentifier(acc.id); setPassword(acc.pass); setErrorMsg(''); }} className="rounded-lg border border-[#E5DED4] bg-white px-3 py-1.5 text-[11px] font-bold text-[#695D51] transition hover:border-[#B9A48E] hover:bg-[#F7F5F1]">
                      {acc.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <p className="mt-8 text-center text-[11px] text-[#A69B8F]">© {new Date().getFullYear()} Kopi Batin. All rights reserved.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

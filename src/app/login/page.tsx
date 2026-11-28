'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sisperpus_token', data.token || `tok_${Date.now()}`);
          localStorage.setItem('sisperpus_user', JSON.stringify(data.user));
        }
        router.push('/admin');
        return;
      }
    } catch {
      // Fallback
    }

    // Default admin credential fallback
    const cleanUser = username.trim().toLowerCase();
    if (
      (cleanUser === 'admin' && password === 'admin123') ||
      (cleanUser === 'iqbal' && password === 'admin123') ||
      (cleanUser === 'haniin' && password === 'admin123')
    ) {
      const sessionUser = {
        name: cleanUser === 'admin' ? 'Administrator' : cleanUser,
        username: cleanUser,
        role: 'admin',
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem('sisperpus_token', `tok_${Date.now()}`);
        localStorage.setItem('sisperpus_user', JSON.stringify(sessionUser));
      }

      router.push('/admin');
    } else {
      setErrorMsg('Username atau kata sandi tidak valid. Silakan periksa kembali.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF9F6] selection:bg-stone-900 selection:text-white">
      {/* Left Panel: Atmospheric Editorial Heritage (Visible on Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-stone-950 text-white flex-col justify-between p-14 xl:p-18 overflow-hidden select-none">
        {/* Full-bleed authentic library image */}
        <img
          src="https://images.unsplash.com/photo-1507842229450-79a1df8c80d4?auto=format&fit=crop&w=1600&q=80"
          alt="Perpustakaan Sekolah"
          className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-75 contrast-125"
        />

        {/* Quiet luxury dark gradients & warm ambient tint */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-rose-950/50" />
        <div className="absolute inset-0 bg-radial from-transparent via-stone-950/40 to-stone-950/90" />

        {/* Top: Minimalist School Library Crest */}
        <div className="relative z-10 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center font-serif font-bold text-amber-200 text-lg shadow-xs transition-transform group-hover:scale-105">
              S
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight text-white block leading-none">
                SISPERPUS
              </span>
              <span className="text-[10px] text-stone-300 font-sans tracking-widest uppercase mt-0.5 block">
                Perpustakaan Sekolah Terpadu
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Thoughtful Editorial Quote */}
        <div className="relative z-10 max-w-lg my-auto py-12">
          <p className="font-serif italic text-2xl xl:text-3xl text-white/95 leading-relaxed mb-6 font-light">
            &ldquo;Perpustakaan bukan sekadar tempat menyimpan buku, melainkan ruang bertemunya gagasan dan tempat tumbuhnya generasi pembelajar.&rdquo;
          </p>

          <div className="flex items-center gap-3 text-stone-300 text-xs">
            <span className="w-8 h-px bg-amber-400/70" />
            <span className="font-medium tracking-wide text-amber-200/90">
              Sistem Informasi Sirkulasi &amp; Preservasi Koleksi
            </span>
          </div>
        </div>

        {/* Bottom: Subtle Footer */}
        <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-stone-400">
          <span>SMK Praktik Lintas Bidang</span>
          <span>Sesi Petugas Terproteksi</span>
        </div>
      </div>

      {/* Right Panel: Clean, Seamless Form (No awkward card-in-card) */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between min-h-screen p-6 sm:p-12 lg:p-16">
        {/* Top Navigation */}
        <div className="w-full max-w-sm mx-auto flex items-center justify-between">
          {/* Mobile Identity */}
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-stone-900 text-amber-200 flex items-center justify-center font-serif font-bold text-sm shadow-xs">
              S
            </div>
            <span className="font-serif font-bold text-base text-stone-900 tracking-tight">
              SISPERPUS
            </span>
          </div>

          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-900 font-medium transition-colors group cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* Center Content: Pure, Spacious Form Container */}
        <div className="w-full max-w-sm mx-auto my-auto py-8">
          <div className="mb-8">
            <h1 className="font-serif text-3xl font-bold text-stone-900 tracking-tight mb-2">
              Masuk Petugas
            </h1>
            <p className="text-xs sm:text-sm text-stone-500 leading-relaxed font-normal">
              Akses panel manajemen untuk mengelola sirkulasi peminjaman, data anggota, dan inventaris buku.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-900 text-xs font-medium flex items-center gap-2.5 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="adminUsername"
                className="block text-xs font-medium text-stone-700 mb-1.5"
              >
                Username atau NIP
              </label>
              <input
                type="text"
                id="adminUsername"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoFocus
                placeholder="Masukkan username atau NIP petugas"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 placeholder-stone-400 transition-all focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 shadow-2xs"
              />
            </div>

            <div>
              <label
                htmlFor="adminPassword"
                className="block text-xs font-medium text-stone-700 mb-1.5"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="adminPassword"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Masukkan kata sandi"
                  autoComplete="current-password"
                  className="w-full text-sm px-3.5 py-2.5 pr-10 rounded-xl border border-stone-200 bg-white text-stone-900 placeholder-stone-400 transition-all focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-700 focus:outline-none cursor-pointer"
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-stone-600 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-stone-300 text-stone-900 focus:ring-stone-900 cursor-pointer"
                />
                <span className="text-stone-600">Ingat sesi di perangkat ini</span>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-stone-900 hover:bg-stone-800 text-white font-medium text-sm py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-sm hover:shadow active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isLoading ? 'Memverifikasi...' : 'Masuk ke Panel Petugas'}
              </button>
            </div>
          </form>
        </div>

        {/* Minimal Bottom Meta */}
        <div className="w-full max-w-sm mx-auto text-xs text-stone-400 text-center py-2">
          &copy; 2026 SISPERPUS &bull; Sistem Informasi Perpustakaan Sekolah
        </div>
      </div>
    </div>
  );
}

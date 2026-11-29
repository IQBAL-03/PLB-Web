'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, ArrowLeft, ArrowRight } from 'lucide-react';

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
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF9F6] selection:bg-rose-950 selection:text-white">
      {/* Left Panel: Deep Maroon Welcome Section (Desktop Split Screen) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-rose-950 via-[#700D1C] to-rose-950 text-white flex-col justify-between p-12 xl:p-16 overflow-hidden select-none">
        {/* Subtle Ambient Decorative Circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-rose-900/30 rounded-full blur-3xl pointer-events-none" />

        {/* Top: Logo & Web Title Only */}
        <div className="relative z-10 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center font-serif font-black text-amber-300 text-lg shadow-sm transition-transform group-hover:scale-105">
              S
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-tight text-white block leading-none">
                SISPERPUS
              </span>
              <span className="text-[10px] text-amber-200/90 font-sans tracking-widest uppercase mt-0.5 block">
                Perpustakaan Sekolah
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Welcome Back Statement & Direct Action */}
        <div className="relative z-10 my-auto max-w-md py-12">
          <h2 className="font-serif text-4xl xl:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            Selamat Datang!
          </h2>
          <p className="text-stone-200/90 text-sm xl:text-base leading-relaxed font-light mb-8">
            Silakan masuk dengan akun resmi petugas untuk mengelola sirkulasi peminjaman, data anggota, dan katalog koleksi buku.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/40 text-white text-xs sm:text-sm font-semibold hover:bg-white hover:text-rose-950 transition-all shadow-sm active:scale-95"
          >
            <span>Katalog Publik Siswa</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bottom: Empty and Clean (Removed PLB, Sesi Petugas, etc) */}
        <div className="relative z-10 text-xs text-stone-300/80">
          &copy; 2026 SISPERPUS
        </div>
      </div>

      {/* Right Panel: Clean, Seamless Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between min-h-screen p-6 sm:p-12 lg:p-16">
        {/* Top Navigation */}
        <div className="w-full max-w-sm mx-auto flex items-center justify-between">
          {/* Mobile Identity */}
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-950 text-amber-300 flex items-center justify-center font-serif font-black text-sm shadow-xs">
              S
            </div>
            <span className="font-serif font-bold text-base text-stone-900 tracking-tight">
              SISPERPUS
            </span>
          </div>

          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 text-xs text-stone-500 hover:text-rose-950 font-medium transition-colors group cursor-pointer"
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
              Masukkan kredensial akun Anda untuk mengakses panel admin perpustakaan.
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
                placeholder="Masukkan username atau NIP"
                className="w-full text-sm px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-900 placeholder-stone-400 transition-all focus:outline-none focus:border-rose-900 focus:ring-1 focus:ring-rose-900 shadow-2xs"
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
                  className="w-full text-sm px-3.5 py-2.5 pr-10 rounded-xl border border-stone-200 bg-white text-stone-900 placeholder-stone-400 transition-all focus:outline-none focus:border-rose-900 focus:ring-1 focus:ring-rose-900 shadow-2xs"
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
                  className="rounded border-stone-300 text-rose-900 focus:ring-rose-900 cursor-pointer"
                />
                <span className="text-stone-600">Ingat sesi di perangkat ini</span>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-rose-900 hover:bg-rose-950 text-white font-medium text-sm py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2"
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

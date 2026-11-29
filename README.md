# SISPERPUS — Sistem Informasi Perpustakaan Sekolah Digital
**SMK N 1 Purwokerto &bull; Projek Praktik Lintas Bidang (PLB) Kelas XII PPLG**

[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel)](https://plb.iqblprojects.my.id)

> **Live Production URL:** [https://plb.iqblprojects.my.id](https://plb.iqblprojects.my.id)

---

## 📖 1. Tentang Projek

**SISPERPUS** adalah platform web modern untuk digitalisasi operasional perpustakaan sekolah di **SMK N 1 Purwokerto**. Sistem ini dirancang untuk mengatasi berbagai kendala pada perpustakaan konvensional, seperti pencatatan buku besar manual yang memakan waktu, antrean panjang saat jam istirahat sekolah, hilangnya data peminjaman, serta kalkulasi denda yang kurang transparan.

Dibangun dengan pendekatan desain *Quiet Luxury & Editorial* (palet warna resmi *deep maroon* `#7B1123`, *amber gold*, dan *warm stone* `#F8F6F0`), SISPERPUS memadukan kemudahan pencarian buku mandiri oleh siswa (*OPAC System*) dengan panel kendali administratif yang cepat dan terintegrasi bagi petugas perpustakaan.

---

## ✨ 2. Fitur Unggulan

### 👨‍🎓 Sisi Siswa (Katalog Publik & OPAC)
1. **Pencarian Buku Realtime**: Mencari judul buku, pengarang, maupun topik secara instan dengan *debounce search*.
2. **Kategori & Pilihan Cepat**: Filter kategori cepat (*Komik & Manga, Fiksi & Sastra, Sains & Teknologi, Sejarah & Biografi, Pengembangan Diri*).
3. **Showcase Buku 3D Interaktif**: Visualisasi interaktif buku terpopuler (*Seporsi Mie Ayam, Look Back, Girl's Last Tour*) dengan efek *tilted 3D* dan *touch-to-hover* khusus layar smartphone.
4. **Peminjaman Mandiri Berbasis NIS**: Siswa dapat mereservasi buku hanya dengan memasukkan Nomor Induk Siswa (NIS).
5. **Cek Kartu Anggota Digital**: Pengecekan status keanggotaan siswa, verifikasi bebas denda, daftar buku yang sedang dipinjam, serta barcode identitas digital.
6. **Ulasan & Rating Bintang**: Siswa dapat membaca ulasan dan memberikan rating bintang pada buku yang telah dibaca.
7. **Panduan 4 Langkah Peminjaman**: Edukasi alur sirkulasi fisik di perpustakaan sekolah.

### 👨‍💼 Sisi Petugas (Panel Admin Perpustakaan)
1. **Autentikasi Split-Screen Modern**: Halaman login aman dengan visual sambutan editorial dan proteksi sesi.
2. **Dashboard Statistik Eksekutif**: Ringkasan data realtime mencakup *Total Koleksi Buku, Total Eksemplar Fisik, Peminjaman Aktif,* dan *Anggota Terdaftar*.
3. **Manajemen Koleksi Buku (CRUD Penuh)**:
   - Tambah buku baru / multi-volume komik.
   - Edit metadata buku, stok eksemplar, rak penyimpanan, dan deskripsi.
   - Hapus buku terintegrasi.
   - Upload sampul digital via Cloudinary Image CDN.
4. **Moderasi Ulasan Buku**: Petugas dapat melihat dan mengelola ulasan yang dikirimkan siswa.
5. **Manajemen Anggota Siswa**: Verifikasi aktivasi kartu anggota siswa baru dan status bebas denda.
6. **Laporan & Sirkulasi Denda Otomatis**:
   - Deteksi keterlambatan jatuh tempo (maksimal 7 hari kerja).
   - Perhitungan denda otomatis Rp 1.000/hari.
   - Tombol satu klik **Lunaskan Denda**.
   - Fitur **Cetak / Simpan PDF Laporan Sirkulasi**.

---

## 🚀 3. Panduan Penggunaan Sistem

### A. Alur Siswa (Meminjam Buku)
```mermaid
graph LR
    A["1. Buka Katalog"] --> B["2. Cari Buku"]
    B --> C["3. Klik Pinjam Buku"]
    C --> D["4. Masukkan NIS"]
    D --> E["5. Validasi Bebas Denda"]
    E --> F["6. Ambil Fisik di Meja Petugas"]
```
1. Kunjungi halaman beranda di browser.
2. Ketik judul buku di kolom pencarian atau klik salah satu filter kategori.
3. Klik tombol **Pinjam Buku** pada kartu buku yang diinginkan.
4. Masukkan **NIS Siswa** (Contoh NIS demo: `20261001`, `20261002`, `20261003`).
5. Sistem akan memeriksa apakah siswa aktif dan bebas dari denda. Jika valid, klik **Konfirmasi Peminjaman**.
6. Datang ke meja sirkulasi perpustakaan **SMK N 1 Purwokerto** untuk serah terima buku fisik.

### B. Alur Petugas Perpustakaan (Admin)
1. Klik tautan **Masuk Petugas** di sudut kanan atas navbar atau buka URL `/login`.
2. Masukkan username dan kata sandi akun petugas resmi.
3. Di **Dashboard Sirkulasi**:
   - Untuk memproses buku kembali: klik tombol **Kembalikan Buku** pada daftar sirkulasi.
   - Jika siswa terlambat: status otomatis menjadi `Terlambat` dengan nominal denda terhitung.
4. Di tab **Kelola Buku**:
   - Klik **+ Tambah Buku / Series** untuk mendaftarkan buku baru.
   - Klik **Edit** untuk memperbarui stok atau sampul buku.
   - Klik **Ulasan** untuk memoderasi ulasan siswa.
5. Di tab **Laporan & Denda**:
   - Pantau total akumulasi denda sekolah dan cetak laporan rekapitulasi menggunakan tombol **Cetak / Simpan PDF**.

---

## 🛠️ 4. Spesifikasi Perangkat & Teknologi

* **Framework Utama**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack Engine, Server Components)
* **Frontend Library**: [React 19](https://react.dev/)
* **Bahasa Pemrograman**: [TypeScript](https://www.typescriptlang.org/)
* **Styling & Desain**: [Tailwind CSS](https://tailwindcss.com/) dengan palet custom *Quiet Luxury*
* **Ikon Antarmuka**: [Lucide React](https://lucide.dev/)
* **Cloud Storage**: [Cloudinary API](https://cloudinary.com/) *(Penyimpanan & Optimasi CDN Sampul Buku)*
* **Database & State**: In-memory persistent database dengan dukungan migrasi [TiDB Cloud](https://tidbcloud.com/) / MySQL
* **Deployment & CI/CD**: [Vercel Edge Network](https://vercel.com/) dan GitHub Version Control

---

## 💻 5. Panduan Instalasi Lokal (Local Development)

### Prasyarat
- [Node.js](https://nodejs.org/) versi 18.18.0 atau versi 20+ (LTS direkomendasikan).
- Manajer paket `npm`, `yarn`, atau `pnpm`.

### Langkah Instalasi

1. **Clone Repositori**:
   ```bash
   git clone https://github.com/IQBAL-03/PLB-Web.git
   cd PLB-Web/plb-sisperpus-next
   ```

2. **Pasang Dependensi**:
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variables (Opsional)**:
   Salin berkas template `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   *(Secara default, sistem sudah dapat berjalan 100% offline menggunakan in-memory database mock bawaan).*

4. **Jalankan Development Server**:
   ```bash
   npm run dev
   ```

5. **Buka di Browser**:
   Buka [http://localhost:3000](http://localhost:3000) di browser favorit Anda.

6. **Build Production (Uji Kompilasi)**:
   ```bash
   npm run build
   npm start
   ```

---

## 📂 6. Struktur Direktori Projek

```text
plb-sisperpus-next/
├── public/                     # Aset statis publik (icon.svg, favicon.ico)
├── src/
│   ├── app/                    # Next.js App Router (Halaman & Endpoint API)
│   │   ├── admin/page.tsx      # Dashboard panel admin petugas
│   │   ├── login/page.tsx      # Halaman autentikasi split-screen
│   │   ├── api/                # REST API Route Handlers
│   │   │   ├── auth/           # Login & sesi API
│   │   │   ├── books/          # CRUD koleksi buku API
│   │   │   ├── members/        # Verifikasi anggota API
│   │   │   ├── transactions/   # Sirkulasi pinjam, kembali & bayar denda
│   │   │   └── upload/cover/   # Upload gambar Cloudinary API
│   │   ├── layout.tsx          # Root layout, font Merriweather & metadata
│   │   ├── page.tsx            # Halaman beranda katalog publik
│   │   └── globals.css         # Styling global Tailwind
│   ├── components/             # Komponen antarmuka modular
│   │   ├── Header.tsx          # Navbar kapsul mengambang
│   │   ├── HeroSection.tsx     # Hero banner & showcase buku 3D
│   │   ├── BookCard.tsx        # Kartu buku katalog
│   │   ├── BookModal.tsx       # Modal detail buku & peminjaman mandiri
│   │   ├── BookFormModal.tsx   # Modal tambah/edit buku admin
│   │   ├── BookReviewsModal.tsx# Modal moderasi ulasan buku
│   │   ├── MemberCardModal.tsx # Modal kartu anggota digital siswa
│   │   ├── LibraryProfileSection.tsx # Slider profil & jam layanan operasional
│   │   ├── BorrowingGuideSection.tsx # Panduan alur peminjaman 4 langkah
│   │   └── Footer.tsx          # Footer identitas SMK N 1 Purwokerto
│   ├── data/                   # Data starter awal perpustakaan
│   ├── lib/                    # Utilitas database (db.ts)
│   └── types/                  # Definisi antarmuka TypeScript
├── .env.example                # Template konfigurasi environment variables
├── package.json                # Manifest dependensi & skrip npm
├── tailwind.config.ts          # Konfigurasi kustom Tailwind CSS
└── tsconfig.json               # Konfigurasi TypeScript
```

---

## 👥 7. Tim Pengembang Projek

Projek ini disusun untuk memenuhi tugas akhir mata pelajaran **Informatika — Praktik Lintas Bidang (PLB)** Kelas XII di **SMK N 1 Purwokerto**:

* **M. Iqbal** — *Lead Backend & Base System Architect*
  - Inisialisasi arsitektur Next.js 16, perancangan skema data, REST API endpoints, integrasi upload Cloudinary, dan setup deployment Vercel.
* **Zed Haniin** — *Lead Frontend UI/UX, Logic Debugger & Systems Refinement*
  - Redesign total UI/UX (*Quiet Luxury Theme*), interaksi 3D buku mobile, refactoring split-screen login, penyempurnaan logika sirkulasi denda, dan branding SMK N 1 Purwokerto.
* **Nasywa & Lala** — *Penyusunan Laporan & Kajian Teori*
* **Afriza & Mikail** — *Dokumentasi & Pengujian Sistem (Quality Assurance)*

---

## 📄 8. Lisensi
Hak Cipta Dilindungi &copy; 2026 **SISPERPUS — SMK N 1 Purwokerto**.
Dibuat untuk tujuan edukasi dan pengembangan sistem informasi perpustakaan sekolah.

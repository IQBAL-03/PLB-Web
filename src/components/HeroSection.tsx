'use client';

import React, { useState } from 'react';
import { Search, BookOpen, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCategoryFilter: (category: string) => void;
}

const quickFilters = [
  'Komik & Manga',
  'Fiksi & Sastra',
  'Sains & Teknologi',
  'Sejarah & Biografi',
  'Pengembangan Diri',
];

export default function HeroSection({
  searchQuery,
  onSearchChange,
  onCategoryFilter,
}: HeroSectionProps) {
  const [activeBook, setActiveBook] = useState<'look-back' | 'mie-ayam' | 'girls-tour' | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const catalogElem = document.getElementById('katalog');
    if (catalogElem) {
      catalogElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookClick = () => {
    const catalogElem = document.getElementById('katalog');
    if (catalogElem) {
      catalogElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookPress = (bookId: 'look-back' | 'mie-ayam' | 'girls-tour') => {
    const isTouchDevice = typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
    if (isTouchDevice) {
      if (activeBook === bookId) {
        handleBookClick();
      } else {
        setActiveBook(bookId);
      }
    } else {
      handleBookClick();
    }
  };

  return (
    <section id="beranda" className="pt-6 sm:pt-12 pb-10 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-5 sm:p-10 lg:p-12 shadow-sm border border-stone-200/90 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center relative z-10">

            {/* Book Showcase Column: Order 1 on Mobile (Above Title), Order 2 on Desktop (Right Side) */}
            <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center justify-center pt-2 pb-4 lg:py-0">
              <div className="relative w-full max-w-md flex items-center justify-center py-2">

                {/* Left Book: Look Back (3D Tilted Left) */}
                <div
                  onClick={() => handleBookPress('look-back')}
                  className={`w-24 sm:w-36 lg:w-40 aspect-[3/4] rounded-xl overflow-hidden shadow-xl transform transition-all duration-300 border-2 border-white cursor-pointer relative bg-stone-900 group select-none ${
                    activeBook === 'look-back'
                      ? '-rotate-6 -translate-y-3 scale-105 z-20 shadow-2xl ring-2 ring-amber-400/80'
                      : '-rotate-12 translate-y-3 sm:translate-y-4 hover:-translate-y-2 hover:-rotate-6 active:scale-105 active:-translate-y-2'
                  }`}
                  title="Look Back - Klik untuk melihat di katalog"
                >
                  <img
                    src="https://res.cloudinary.com/tla0kvyw/image/upload/v1795280539/sisperpus/covers/cz2u1ghpk1jwmw1f3raz.png"
                    alt="Sampul Look Back"
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      activeBook === 'look-back' ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300 flex flex-col justify-end p-2 sm:p-2.5 ${
                      activeBook === 'look-back' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className="text-[9px] font-bold text-amber-300 leading-tight">Komik</span>
                    <span className="text-[10px] sm:text-xs font-bold text-white leading-tight">Look Back</span>
                    {activeBook === 'look-back' && (
                      <span className="text-[8px] sm:text-[9px] text-stone-200 mt-0.5 font-medium flex items-center gap-0.5">
                        Lihat katalog <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Center Main Book: Seporsi Mie Ayam Sebelum Mati (Standing Tall & Prominent) */}
                <div
                  onClick={() => handleBookPress('mie-ayam')}
                  className={`w-32 sm:w-44 lg:w-48 aspect-[3/4] rounded-xl overflow-hidden shadow-2xl transform transition-all duration-300 border-2 border-white -mx-3 sm:-mx-5 lg:-mx-6 relative bg-stone-900 cursor-pointer group select-none ${
                    activeBook === 'mie-ayam'
                      ? '-translate-y-4 scale-110 z-20 shadow-2xl ring-2 ring-amber-400/80'
                      : 'z-10 hover:-translate-y-3 hover:scale-105 active:scale-105 active:-translate-y-2'
                  }`}
                  title="Seporsi Mie Ayam Sebelum Mati - Klik untuk melihat di katalog"
                >
                  <img
                    src="https://res.cloudinary.com/tla0kvyw/image/upload/v1795421943/sisperpus/covers/inej87lksstjuvr8u97c.jpg"
                    alt="Sampul Seporsi Mie Ayam Sebelum Mati"
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      activeBook === 'mie-ayam' ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                  
                  {/* Rating badge on cover */}
                  <div className="absolute top-2 right-2 bg-stone-900/85 backdrop-blur-xs text-amber-400 font-bold text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded shadow-sm">
                    ★ 5.0
                  </div>

                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300 flex flex-col justify-end p-2.5 sm:p-3 ${
                      activeBook === 'mie-ayam' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className="text-[9px] sm:text-[10px] font-bold text-amber-300 leading-tight">Fiksi &amp; Sastra</span>
                    <span className="text-xs sm:text-sm font-bold text-white leading-tight">Seporsi Mie Ayam...</span>
                    {activeBook === 'mie-ayam' && (
                      <span className="text-[8px] sm:text-[9px] text-stone-200 mt-0.5 font-medium flex items-center gap-0.5">
                        Lihat katalog <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Book: Girl's Last Tour (3D Tilted Right) */}
                <div
                  onClick={() => handleBookPress('girls-tour')}
                  className={`w-24 sm:w-36 lg:w-40 aspect-[3/4] rounded-xl overflow-hidden shadow-xl transform transition-all duration-300 border-2 border-white cursor-pointer relative bg-stone-900 group select-none ${
                    activeBook === 'girls-tour'
                      ? 'rotate-6 -translate-y-3 scale-105 z-20 shadow-2xl ring-2 ring-amber-400/80'
                      : 'rotate-12 translate-y-3 sm:translate-y-4 hover:-translate-y-2 hover:rotate-6 active:scale-105 active:-translate-y-2'
                  }`}
                  title="Girl's Last Tour - Klik untuk melihat di katalog"
                >
                  <img
                    src="https://res.cloudinary.com/tla0kvyw/image/upload/v1795618570/sisperpus/covers/q4zacx2i0axolglffjyu.avif"
                    alt="Sampul Girl's Last Tour"
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      activeBook === 'girls-tour' ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300 flex flex-col justify-end p-2 sm:p-2.5 ${
                      activeBook === 'girls-tour' ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <span className="text-[9px] font-bold text-amber-300 leading-tight">Manga</span>
                    <span className="text-[10px] sm:text-xs font-bold text-white leading-tight">Girl&apos;s Last Tour</span>
                    {activeBook === 'girls-tour' && (
                      <span className="text-[8px] sm:text-[9px] text-stone-200 mt-0.5 font-medium flex items-center gap-0.5">
                        Lihat katalog <ArrowRight className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>
                </div>

              </div>
            </div>

            {/* Left Column: Heading, OPAC Search & Fast Filters (Order 2 on Mobile, Order 1 on Desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col">
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-3 sm:mb-4">
                Temukan Cerita &amp; Ilmu Favoritmu
              </h1>

              <p className="text-stone-600 text-xs sm:text-base leading-relaxed mb-5 sm:mb-7 max-w-xl">
                Jelajahi ribuan koleksi sastra, sains, ensiklopedia akademik, dan serial manga edukatif. Pinjam buku dengan mudah dan cepat menggunakan Nomor Induk Siswa (NIS).
              </p>

              {/* Modern OPAC Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="bg-stone-50 hover:bg-white focus-within:bg-white border-2 border-stone-300 focus-within:border-rose-900 rounded-2xl p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-xs transition-all mb-5 sm:mb-6"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 flex-grow px-2.5 sm:px-3 py-1">
                  <Search className="w-4 h-4 sm:w-5 h-5 text-stone-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Cari judul buku, pengarang, manga, atau topik..."
                    className="w-full text-xs sm:text-sm bg-transparent border-none text-stone-900 placeholder-stone-400 focus:outline-none font-medium"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      className="text-stone-400 hover:text-stone-700 text-xs font-bold px-1.5 py-0.5 rounded-full hover:bg-stone-200"
                    >
                      &times;
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-rose-900 hover:bg-rose-950 text-white font-bold text-xs sm:text-sm transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-rose-800 shrink-0 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300" />
                  <span>Cari Buku</span>
                </button>
              </form>

              {/* Quick Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
                <span className="text-stone-500 font-semibold flex items-center gap-1 text-[11px] sm:text-xs">
                  <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-stone-400" />
                  <span>Pilihan Cepat:</span>
                </span>
                {quickFilters.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      onCategoryFilter(category);
                      const catElem = document.getElementById('katalog');
                      if (catElem) catElem.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-stone-100 hover:bg-rose-900 hover:text-white text-stone-700 font-semibold text-[11px] sm:text-xs transition-all cursor-pointer border border-stone-200/80 shadow-2xs hover:shadow-xs active:scale-95"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

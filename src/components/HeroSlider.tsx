import { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Home,
  Images,
  Newspaper,
  Phone,
  Search,
  Settings,
} from 'lucide-react';
import type { HeroSlide, SchoolSettings, SectionId } from '../types/school';
import { SmartImage } from './SmartImage';

interface HeroSliderProps {
  slides: HeroSlide[];
  settings: SchoolSettings;
  staffCount: number;
  achievementCount: number;
  onNavigate: (section: SectionId) => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
}

const QUICK_ACCESS_ITEMS: {
  id: SectionId;
  label: string;
  icon: typeof Home;
}[] = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'berita', label: 'Berita', icon: Newspaper },
  { id: 'agenda', label: 'Agenda', icon: Calendar },
  { id: 'galeri', label: 'Galeri', icon: Images },
  { id: 'ppdb', label: 'PPDB', icon: ClipboardList },
  { id: 'kontak', label: 'Kontak', icon: Phone },
];

export function HeroSlider({
  slides,
  settings,
  staffCount,
  achievementCount,
  onNavigate,
  onOpenSearch,
  onOpenSettings,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const current = slides[activeIndex] ?? slides[0];
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      id="beranda"
      aria-label="Beranda dan sorotan sekolah"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#F1F6FC]"
    >
      {/* Full-bleed Hero Carousel */}
      <div className="relative h-[530px] sm:h-[520px] lg:h-[580px] overflow-hidden bg-[#0A2E6E]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <SmartImage
              src={slide.imageUrl}
              alt={slide.imageAlt}
              fallbackTitle={slide.title}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover object-[center_22%]"
            />
            {/* High-contrast left-to-right royal navy scrim ensuring WCAG AA contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#061C45]/94 via-[#0A2E6E]/78 to-[#0A2E6E]/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#061C45]/75 via-transparent to-transparent"
            />
          </div>
        ))}

        {/* Slide foreground content */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-5 sm:px-6 lg:px-8 flex flex-col justify-center pb-28 sm:pb-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#FACC15] tracking-wide mb-2.5 sm:mb-3">
              {current.caption}
            </p>
            <h1 className="text-[clamp(1.85rem,4.4vw,3.75rem)] font-extrabold text-white leading-[1.1] tracking-tight text-balance">
              {current.title}
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-100/95 leading-relaxed max-w-xl">
              {current.subtitle}
            </p>
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate(current.ctaTarget)}
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#061C45] font-bold text-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {current.ctaLabel}
              </button>
              <button
                type="button"
                onClick={() => onNavigate(current.secondaryTarget)}
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-white/12 hover:bg-white/22 text-white border border-white/35 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 backdrop-blur-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {current.secondaryLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Slider controls */}
        {slides.length > 1 && (
          <div className="absolute z-20 bottom-16 sm:bottom-20 inset-x-0 sm:inset-x-auto sm:right-6 lg:right-8 flex items-center justify-center sm:justify-end gap-2 px-5 sm:px-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Slide sebelumnya"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#061C45]/60 hover:bg-[#061C45]/85 text-white border border-white/25 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <div className="flex items-center gap-1.5 px-2" role="tablist" aria-label="Pilih slide">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Tampilkan slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? 'w-7 bg-[#FACC15]'
                      : 'w-2 bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Slide berikutnya"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#061C45]/60 hover:bg-[#061C45]/85 text-white border border-white/25 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Signature 6-item Quick Access Strip (matching reference laptop & mobile mockup) */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3 sm:p-4">
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
            {QUICK_ACCESS_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="group flex flex-col items-center justify-center gap-2 py-3 px-2 rounded-lg hover:bg-[#F1F6FC] text-slate-700 hover:text-[#1557B0] transition-colors focus-visible:outline-2 focus-visible:outline-[#1557B0]"
              >
                <span className="w-10 h-10 rounded-lg bg-[#F1F6FC] group-hover:bg-[#1557B0] text-[#1557B0] group-hover:text-white flex items-center justify-center transition-colors">
                  <Icon className="w-5 h-5" strokeWidth={1.9} />
                </span>
                <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Clean key metrics & global search strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-200/80 pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0A2E6E] tabular-nums tracking-tight">
                {settings.accreditation.split(' ')[0]}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Akreditasi Sekolah
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0A2E6E] tabular-nums tracking-tight">
                {staffCount}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Guru & Tenaga Kependidikan
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0A2E6E] tabular-nums tracking-tight">
                {settings.ppdbQuota}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Kuota PPDB {settings.ppdbYear}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-[#0A2E6E] tabular-nums tracking-tight">
                {achievementCount}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Prestasi Tercatat
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-3 px-4 py-3 rounded-lg bg-white border border-slate-200 hover:border-[#1557B0] text-sm text-slate-500 hover:text-[#0A2E6E] transition-colors w-full sm:w-64 text-left focus-visible:outline-2 focus-visible:outline-[#1557B0]"
            >
              <Search className="w-4 h-4 shrink-0 text-[#1557B0]" />
              <span className="truncate flex-1">Cari berita, guru, agenda...</span>
              <kbd className="hidden sm:inline font-mono text-[11px] text-slate-400">
                /
              </kbd>
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0A2E6E] hover:bg-[#1557B0] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557B0]"
            >
              <Settings className="w-4 h-4 shrink-0" />
              <span>Pengaturan</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

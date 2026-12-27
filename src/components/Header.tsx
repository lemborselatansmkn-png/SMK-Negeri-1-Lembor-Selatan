import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { SectionId } from '../types/school';
import { SchoolLogo } from './SchoolLogo';

interface HeaderProps {
  schoolName: string;
  activeSection: SectionId;
  onNavigate: (section: SectionId) => void;
  onOpenSettings?: () => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'profil', label: 'Profil' },
  { id: 'berita', label: 'Berita' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'kontak', label: 'Kontak' },
];

export function Header({
  schoolName,
  activeSection,
  onNavigate,
  onOpenSettings,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: SectionId) => {
    setMobileOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200/80 no-print">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand wordmark (single line, no subtitle/pill clutter) */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNav('beranda');
          }}
          className="flex items-center gap-2 text-[#0A2E6E] font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557B0] rounded"
        >
          <SchoolLogo className="w-8 h-8 shrink-0" />
          <span className="font-[var(--font-display)]">{schoolName}</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'berita' && activeSection === 'agenda');
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1557B0] rounded ${
                  isActive
                    ? 'text-[#1557B0] font-semibold'
                    : 'hover:text-[#0A2E6E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#1557B0]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('ppdb')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1557B0] hover:bg-[#0F3F94] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557B0]"
          >
            Daftar PPDB
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0A2E6E] hover:bg-[#F1F6FC] transition-colors focus-visible:outline-2 focus-visible:outline-[#1557B0]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="md:hidden absolute inset-x-0 top-16 bg-white border-b border-slate-200 shadow-lg px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.id);
              }}
              className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? 'bg-[#F1F6FC] text-[#1557B0] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#agenda"
            onClick={(e) => {
              e.preventDefault();
              handleNav('agenda');
            }}
            className="block px-3 py-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Agenda Sekolah
          </a>
          {onOpenSettings && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSettings();
              }}
              className="block w-full text-left px-3 py-3 rounded-lg text-sm font-semibold text-[#1557B0] hover:bg-[#F1F6FC]"
            >
              Menu Pengaturan
            </button>
          )}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('ppdb')}
              className="w-full py-3 px-4 rounded-lg bg-[#1557B0] text-white text-sm font-semibold hover:bg-[#0F3F94] transition-colors"
            >
              Daftar PPDB
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

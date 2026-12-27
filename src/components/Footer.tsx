import { ShieldCheck, SlidersHorizontal, Zap } from 'lucide-react';
import type { SchoolSettings, SectionId } from '../types/school';
import { SchoolLogo } from './SchoolLogo';

interface FooterProps {
  settings: SchoolSettings;
  onNavigate: (section: SectionId) => void;
  onOpenAdmin: () => void;
}

export function Footer({ settings, onNavigate, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#0A2E6E] text-white no-print">
      {/* Trust band echoing the reference banner's navy bottom strip */}
      <div className="border-b border-white/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-white">Gratis & Tanpa Biaya Langganan</p>
              <p className="text-xs text-slate-200/90 mt-1 leading-relaxed">
                Berjalan penuh di browser tanpa API berbayar, tanpa server berbayar, dan tanpa kartu kredit.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <Zap className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-white">Cepat, Aman & Responsif</p>
              <p className="text-xs text-slate-200/90 mt-1 leading-relaxed">
                Nyaman diakses melalui komputer maupun ponsel dengan struktur informasi yang jelas.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <SlidersHorizontal className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm text-white">Mudah Dikelola Mandiri</p>
              <p className="text-xs text-slate-200/90 mt-1 leading-relaxed">
                Perbarui berita, agenda, GTK, dan verifikasi pendaftar PPDB langsung dari panel admin.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <SchoolLogo className="w-9 h-9 shrink-0" />
            <span className="font-[var(--font-display)] text-xl font-bold tracking-tight">
              {settings.name}
            </span>
          </div>
          <p className="text-sm text-slate-200/90 max-w-sm leading-relaxed">
            {settings.tagline}. {settings.address}
          </p>
          <p className="text-xs text-slate-300 font-mono tabular-nums">
            NPSN {settings.npsn} · Akreditasi {settings.accreditation}
          </p>
        </div>

        <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-[#FACC15] mb-3 text-xs tracking-wide">
              Menu Utama
            </h3>
            <ul className="space-y-2 text-slate-200">
              {(
                [
                  { id: 'beranda', label: 'Beranda' },
                  { id: 'profil', label: 'Profil & GTK' },
                  { id: 'berita', label: 'Berita & Info' },
                  { id: 'agenda', label: 'Agenda' },
                ] as { id: SectionId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-[#FACC15] mb-3 text-xs tracking-wide">
              Layanan
            </h3>
            <ul className="space-y-2 text-slate-200">
              {(
                [
                  { id: 'galeri', label: 'Galeri & Prestasi' },
                  { id: 'ppdb', label: 'PPDB Online' },
                  { id: 'kontak', label: 'Kontak Kami' },
                ] as { id: SectionId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
          <div className="md:text-right">
            <p className="text-xs text-slate-300 mb-2">Edit Data Website</p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="px-5 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#061C45] text-sm font-bold transition-colors whitespace-nowrap"
            >
              Menu Pengaturan
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} {settings.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{settings.email} · {settings.phone}</p>
        </div>
      </div>
    </footer>
  );
}

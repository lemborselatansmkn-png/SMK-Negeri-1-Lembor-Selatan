import { useMemo, useState } from 'react';
import { Trophy, X } from 'lucide-react';
import type {
  AchievementItem,
  GalleryCategory,
  GalleryItem,
} from '../types/school';
import { filterGallery, formatDateId } from '../utils/schoolLogic';
import { SmartImage } from './SmartImage';

interface GalleryAchievementsSectionProps {
  gallery: GalleryItem[];
  achievements: AchievementItem[];
}

const GALLERY_FILTERS: ('Semua' | GalleryCategory)[] = [
  'Semua',
  'Prestasi',
  'Kegiatan',
  'Fasilitas',
  'Ekstrakurikuler',
];

export function GalleryAchievementsSection({
  gallery,
  achievements,
}: GalleryAchievementsSectionProps) {
  const [filter, setFilter] = useState<'Semua' | GalleryCategory>('Semua');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const visibleGallery = useMemo(
    () => filterGallery(gallery, filter),
    [gallery, filter]
  );

  return (
    <section
      id="galeri"
      aria-labelledby="heading-galeri"
      className="py-16 sm:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Galeri Dokumentasi */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Dokumentasi Sekolah
              </p>
              <h2
                id="heading-galeri"
                className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight"
              >
                Galeri Kegiatan
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter galeri"
              className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#F1F6FC] rounded-lg max-w-full"
            >
              {GALLERY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filter === cat
                      ? 'bg-white text-[#0A2E6E] shadow-xs'
                      : 'text-slate-600 hover:text-[#0A2E6E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {visibleGallery.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F1F6FC]/50 p-10 text-center">
              <p className="text-sm text-slate-600">
                Belum ada foto untuk kategori {filter}.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePhoto(item)}
                  className="group text-left bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557B0]"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <SmartImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-[#1557B0]">{item.category}</span>
                      {' · '}
                      {formatDateId(item.date)}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-[#0A2E6E] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Prestasi Siswa */}
        <div>
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Rekam Jejak Kejuaraan
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight">
                Prestasi Siswa
              </h2>
            </div>
            <Trophy className="w-7 h-7 text-[#EAB308] shrink-0 hidden sm:block" aria-hidden="true" />
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0A2E6E] text-white text-xs font-semibold">
                  <th className="py-3.5 px-5">Tahun</th>
                  <th className="py-3.5 px-5">Kompetisi / Ajang</th>
                  <th className="py-3.5 px-5">Nama Siswa / Tim</th>
                  <th className="py-3.5 px-5 hidden md:table-cell">Tingkat</th>
                  <th className="py-3.5 px-5 text-right">Capaian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm bg-white">
                {achievements.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F1F6FC]/50 transition-colors">
                    <td className="py-3.5 px-5 font-mono tabular-nums font-semibold text-[#1557B0]">
                      {item.year}
                    </td>
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#0A2E6E]">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 md:hidden">
                        {item.level} · {item.field}
                      </p>
                    </td>
                    <td className="py-3.5 px-5 text-slate-700">{item.studentName}</td>
                    <td className="py-3.5 px-5 text-slate-600 hidden md:table-cell">
                      {item.level}
                    </td>
                    <td className="py-3.5 px-5 text-right font-semibold text-[#0A2E6E] whitespace-nowrap">
                      {item.rank}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#061C45]/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="bg-white rounded-xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#061C45]">
              <SmartImage
                src={activePhoto.imageUrl}
                alt={activePhoto.imageAlt}
                fallbackTitle={activePhoto.title}
                className="w-full max-h-[65vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Tutup foto galeri"
                className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#061C45]/75 hover:bg-[#061C45] text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-[#1557B0]">{activePhoto.category}</span>
                {' · '}
                {formatDateId(activePhoto.date)}
                {' · '}
                Foto: {activePhoto.photographer}
              </p>
              <h3 id="lightbox-title" className="mt-1.5 text-lg font-bold text-[#0A2E6E]">
                {activePhoto.title}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

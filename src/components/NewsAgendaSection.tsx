import { useMemo, useState } from 'react';
import { Calendar, Clock, MapPin, Search, X } from 'lucide-react';
import type { AgendaItem, NewsArticle, NewsCategory } from '../types/school';
import { filterNews, formatDateId, sortAgendaUpcoming } from '../utils/schoolLogic';
import { SmartImage } from './SmartImage';

interface NewsAgendaSectionProps {
  news: NewsArticle[];
  agenda: AgendaItem[];
  onOpenArticle: (article: NewsArticle) => void;
  onOpenAgenda: (item: AgendaItem) => void;
}

const NEWS_CATEGORIES: ('Semua' | NewsCategory)[] = [
  'Semua',
  'Berita',
  'Pengumuman',
  'Akademik',
  'Kegiatan',
];

export function NewsAgendaSection({
  news,
  agenda,
  onOpenArticle,
  onOpenAgenda,
}: NewsAgendaSectionProps) {
  const [category, setCategory] = useState<'Semua' | NewsCategory>('Semua');
  const [query, setQuery] = useState('');

  const filteredNews = useMemo(
    () => filterNews(news, category, query),
    [news, category, query]
  );

  const upcomingAgenda = useMemo(() => sortAgendaUpcoming(agenda), [agenda]);
  const leadArticle = filteredNews[0];
  const secondaryArticles = filteredNews.slice(1);

  return (
    <section
      id="berita"
      aria-labelledby="heading-berita"
      className="py-16 sm:py-20 bg-[#F1F6FC] border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Informasi & Berita */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                  Informasi Terkini
                </p>
                <h2
                  id="heading-berita"
                  className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight"
                >
                  Berita & Pengumuman
                </h2>
              </div>
              <label className="relative block">
                <span className="sr-only">Cari berita atau pengumuman</span>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari artikel..."
                  className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-[#1557B0] focus:outline-2 focus:outline-[#1557B0]/20 bg-white"
                />
              </label>
            </div>

            <div
              role="tablist"
              aria-label="Filter kategori berita"
              className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-white border border-slate-200/80 rounded-lg mb-6 max-w-full"
            >
              {NEWS_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    category === cat
                      ? 'bg-[#1557B0] text-white'
                      : 'text-slate-600 hover:text-[#0A2E6E]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredNews.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
                <p className="text-sm font-medium text-slate-700">
                  Belum ada berita yang sesuai dengan filter atau kata kunci Anda.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategory('Semua');
                    setQuery('');
                  }}
                  className="mt-3 text-sm font-semibold text-[#1557B0] hover:underline"
                >
                  Reset pencarian berita
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Lead article */}
                {leadArticle && (
                  <article className="bg-white rounded-xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
                    <div className="md:col-span-6 aspect-[16/10] md:aspect-auto bg-slate-100 overflow-hidden">
                      <SmartImage
                        src={leadArticle.imageUrl}
                        alt={leadArticle.imageAlt}
                        fallbackTitle={leadArticle.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="md:col-span-6 p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-slate-500">
                          <span className="font-semibold text-[#1557B0]">
                            {leadArticle.category}
                          </span>
                          {' · '}
                          {formatDateId(leadArticle.date)}
                          {' · '}
                          {leadArticle.readTimeMinutes} mnt baca
                        </p>
                        <h3 className="mt-2.5 text-xl font-bold text-[#0A2E6E] leading-snug">
                          {leadArticle.title}
                        </h3>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                          {leadArticle.excerpt}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs text-slate-500">{leadArticle.author}</span>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(leadArticle)}
                          className="text-sm font-semibold text-[#1557B0] hover:text-[#0A2E6E] transition-colors"
                        >
                          Baca selengkapnya
                        </button>
                      </div>
                    </div>
                  </article>
                )}

                {/* Secondary articles grid */}
                {secondaryArticles.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {secondaryArticles.map((article) => (
                      <article
                        key={article.id}
                        className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                      >
                        <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                          <SmartImage
                            src={article.imageUrl}
                            alt={article.imageAlt}
                            fallbackTitle={article.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <p className="text-xs text-slate-500">
                            <span className="font-semibold text-[#1557B0]">
                              {article.category}
                            </span>
                            {' · '}
                            {formatDateId(article.date)}
                          </p>
                          <h3 className="mt-2 text-base font-bold text-[#0A2E6E] leading-snug">
                            {article.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1 line-clamp-3">
                            {article.excerpt}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenArticle(article)}
                            className="mt-4 self-start text-sm font-semibold text-[#1557B0] hover:text-[#0A2E6E] transition-colors"
                          >
                            Baca selengkapnya
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Agenda Sekolah */}
          <aside id="agenda" aria-labelledby="heading-agenda" className="lg:col-span-4">
            <div className="mb-6">
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Kalender Kegiatan
              </p>
              <h2
                id="heading-agenda"
                className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight"
              >
                Agenda Sekolah
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-200/80">
              {upcomingAgenda.length === 0 ? (
                <p className="p-6 text-sm text-slate-600">
                  Belum ada agenda mendatang yang dijadwalkan.
                </p>
              ) : (
                upcomingAgenda.map((item) => {
                  const dateObj = new Date(`${item.date}T00:00:00`);
                  const dayNum = Number.isNaN(dateObj.getDate())
                    ? '01'
                    : String(dateObj.getDate()).padStart(2, '0');
                  const monthShort = Number.isNaN(dateObj.getMonth())
                    ? 'JAN'
                    : dateObj
                        .toLocaleDateString('id-ID', { month: 'short' })
                        .toUpperCase();

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onOpenAgenda(item)}
                      className="w-full text-left p-5 hover:bg-[#F1F6FC]/60 transition-colors flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1557B0]"
                    >
                      <div className="w-12 shrink-0 rounded-lg bg-[#0A2E6E] text-white text-center py-2">
                        <p className="text-lg font-extrabold leading-none tabular-nums font-mono">
                          {dayNum}
                        </p>
                        <p className="text-[11px] font-semibold tracking-wider text-[#FACC15] mt-1">
                          {monthShort}
                        </p>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#1557B0] font-semibold">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 text-sm font-bold text-[#0A2E6E] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-500 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          <span>{item.time}</span>
                        </p>
                        <p className="mt-1 text-xs text-slate-500 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061C45]/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-article-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
          <SmartImage
            src={article.imageUrl}
            alt={article.imageAlt}
            fallbackTitle={article.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup artikel"
            className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#061C45]/75 hover:bg-[#061C45] text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-xs text-slate-500">
            <span className="font-semibold text-[#1557B0]">{article.category}</span>
            {' · '}
            {formatDateId(article.date)}
            {' · '}
            {article.author}
            {' · '}
            {article.readTimeMinutes} mnt baca
          </p>
          <h3
            id="modal-article-title"
            className="mt-2 text-2xl font-bold text-[#0A2E6E] leading-snug"
          >
            {article.title}
          </h3>
          <div className="mt-5 space-y-4 text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
            {article.content}
          </div>
          <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold transition-colors"
            >
              Tutup Artikel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AgendaModalProps {
  item: AgendaItem | null;
  onClose: () => void;
}

export function AgendaModal({ item, onClose }: AgendaModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061C45]/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-agenda-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-lg w-full shadow-2xl border border-slate-200 p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#1557B0]">
              Agenda {item.category}
            </p>
            <h3
              id="modal-agenda-title"
              className="mt-1 text-xl font-bold text-[#0A2E6E] leading-snug"
            >
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail agenda"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <dl className="mt-5 space-y-2.5 text-sm text-slate-700 border-y border-slate-200 py-4">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-[#1557B0] shrink-0" />
            <dt className="sr-only">Tanggal</dt>
            <dd>{formatDateId(item.date)}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#1557B0] shrink-0" />
            <dt className="sr-only">Waktu</dt>
            <dd>{item.time}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#1557B0] shrink-0" />
            <dt className="sr-only">Lokasi</dt>
            <dd>{item.location}</dd>
          </div>
        </dl>

        <p className="mt-4 text-sm text-slate-600 leading-relaxed">
          {item.description}
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Penyelenggara: {item.organizer}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { SchoolDatabase } from '../types/school';
import { searchSchoolContent, type SearchResultItem } from '../utils/schoolLogic';

interface SearchModalProps {
  open: boolean;
  db: SchoolDatabase;
  onClose: () => void;
  onSelectResult: (result: SearchResultItem) => void;
}

export function SearchModal({ open, db, onClose, onSelectResult }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(
    () => searchSchoolContent(db, query),
    [db, query]
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061C45]/65 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian cepat website sekolah"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#1557B0] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik kata kunci (mis. olimpiade, PPDB, matematika, laboratorium)..."
            aria-label="Kata kunci pencarian"
            className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {query.trim().length < 2 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              Ketik minimal 2 huruf untuk mencari berita, agenda, GTK, fasilitas, atau prestasi.
            </p>
          ) : results.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-600">
              Tidak ditemukan hasil untuk “{query}”.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectResult(item);
                      onClose();
                    }}
                    className="w-full text-left px-3.5 py-3 rounded-lg hover:bg-[#F1F6FC] transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#1557B0]">
                        {item.type}
                      </p>
                      <p className="text-sm font-semibold text-[#0A2E6E] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

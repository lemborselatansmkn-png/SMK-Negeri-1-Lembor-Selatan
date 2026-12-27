import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Download, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import { SEED_DATABASE } from '../data/seedData';
import type { PpdbStatus, SchoolDatabase } from '../types/school';
import { buildPpdbCsv, formatDateId, parseBackupJson } from '../utils/schoolLogic';
import { ContactPpdbTab, IdentityTab } from './settings/IdentityAndContactTabs';
import {
  AgendaTab,
  FacilitiesProgramsTab,
  GalleryAchievementsTab,
  NewsTab,
  SliderTab,
  StaffTab,
} from './settings/MediaContentTabs';

interface AdminModalProps {
  open: boolean;
  db: SchoolDatabase;
  onClose: () => void;
  onUpdateDb: (updater: (prev: SchoolDatabase) => SchoolDatabase) => void;
  onResetDemo: () => void;
}

type AdminTab =
  | 'identitas'
  | 'kontak'
  | 'slider'
  | 'berita'
  | 'agenda'
  | 'gtk'
  | 'fasilitas'
  | 'galeri'
  | 'ppdb'
  | 'pesan'
  | 'cadangkan';

const PPDB_STATUSES: PpdbStatus[] = [
  'Menunggu Verifikasi',
  'Terverifikasi',
  'Diterima',
  'Cadangan',
];

export function AdminModal({
  open,
  db,
  onClose,
  onUpdateDb,
  onResetDemo,
}: AdminModalProps) {
  const [tab, setTab] = useState<AdminTab>('identitas');
  const [notice, setNotice] = useState<{ text: string; tone: 'ok' | 'error' } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const importRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (!open) return null;

  const flash = (text: string, tone: 'ok' | 'error' = 'ok') => {
    setNotice({ text, tone });
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setNotice(null), 4000);
  };

  const handleExportCsv = () => {
    const csv = buildPpdbCsv(db.ppdbApplications);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ppdb-smkn1-lembor-selatan-${db.settings.ppdbYear.replace(/[^0-9]/g, '-')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    flash('Data pendaftar PPDB berhasil diunduh (CSV).');
  };

  const handleExportJson = () => {
    const json = JSON.stringify(db, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `cadangan-smkn1-lembor-selatan-${stamp}.json`;
    link.click();
    URL.revokeObjectURL(url);
    flash('Seluruh data website berhasil dicadangkan ke file JSON.');
  };

  const handleImportJson = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const result = parseBackupJson(content, SEED_DATABASE);
      if (!result.ok) {
        flash(result.error, 'error');
        return;
      }
      onUpdateDb(() => result.data);
      flash('Data cadangan JSON berhasil dipulihkan.');
    };
    reader.onerror = () => {
      flash('Gagal membaca file cadangan.', 'error');
    };
    reader.readAsText(file);
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'identitas', label: 'Identitas & Profil' },
    { id: 'kontak', label: 'Kontak & PPDB' },
    { id: 'slider', label: `Slider (${db.slides.length})` },
    { id: 'berita', label: `Berita (${db.news.length})` },
    { id: 'agenda', label: `Agenda (${db.agenda.length})` },
    { id: 'gtk', label: `GTK (${db.staff.length})` },
    { id: 'fasilitas', label: 'Fasilitas & Jurusan' },
    { id: 'galeri', label: 'Galeri & Prestasi' },
    { id: 'ppdb', label: `Pendaftar (${db.ppdbApplications.length})` },
    { id: 'pesan', label: `Pesan (${db.messages.length})` },
    { id: 'cadangkan', label: 'Cadangkan' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061C45]/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#0A2E6E] text-white flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 id="admin-modal-title" className="text-base sm:text-lg font-bold truncate">
              Menu Pengaturan — {db.settings.name}
            </h2>
            <p className="text-xs text-slate-200 mt-0.5">
              Gratis selamanya · Data tersimpan otomatis di browser perangkat ini dan dapat dicadangkan ke JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu pengaturan"
            className="w-9 h-9 rounded-lg hover:bg-white/15 flex items-center justify-center text-white shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation tabs */}
        <div className="px-4 sm:px-6 py-2.5 bg-[#F1F6FC] border-b border-slate-200 overflow-x-auto shrink-0">
          <div
            className="inline-flex items-center gap-1"
            role="tablist"
            aria-label="Kategori pengaturan website"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  tab === t.id
                    ? 'bg-[#1557B0] text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Inline feedback banner */}
        {notice && (
          <div
            role="status"
            className={`px-5 sm:px-6 py-2.5 text-xs font-semibold border-b shrink-0 ${
              notice.tone === 'error'
                ? 'bg-red-50 text-red-800 border-red-200'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {notice.text}
          </div>
        )}

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {tab === 'identitas' && (
            <IdentityTab
              settings={db.settings}
              onSaveSettings={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, settings: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'kontak' && (
            <ContactPpdbTab
              settings={db.settings}
              onSaveSettings={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, settings: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'slider' && (
            <SliderTab
              slides={db.slides}
              onChange={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, slides: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'berita' && (
            <NewsTab
              news={db.news}
              onChange={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, news: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'agenda' && (
            <AgendaTab
              agenda={db.agenda}
              onChange={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, agenda: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'gtk' && (
            <StaffTab
              staff={db.staff}
              onChange={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, staff: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'fasilitas' && (
            <FacilitiesProgramsTab
              facilities={db.facilities}
              programs={db.programs}
              onChangeFacilities={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, facilities: next }));
                flash(msg);
              }}
              onChangePrograms={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, programs: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'galeri' && (
            <GalleryAchievementsTab
              gallery={db.gallery}
              achievements={db.achievements}
              onChangeGallery={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, gallery: next }));
                flash(msg);
              }}
              onChangeAchievements={(next, msg) => {
                onUpdateDb((prev) => ({ ...prev, achievements: next }));
                flash(msg);
              }}
              onFlash={(msg) => flash(msg, 'error')}
            />
          )}

          {tab === 'ppdb' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#0A2E6E]">
                  Daftar Pendaftar PPDB
                </h3>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
                >
                  <Download className="w-4 h-4" />
                  Unduh CSV
                </button>
              </div>

              {db.ppdbApplications.length === 0 ? (
                <p className="text-sm text-slate-600">Belum ada data pendaftar.</p>
              ) : (
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                        <th className="py-3 px-4">Kode</th>
                        <th className="py-3 px-4">Nama & NISN</th>
                        <th className="py-3 px-4">Jalur / Program Keahlian</th>
                        <th className="py-3 px-4">Status Seleksi</th>
                        <th className="py-3 px-4 text-right">Hapus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {db.ppdbApplications.map((app) => (
                        <tr key={app.id}>
                          <td className="py-3 px-4 font-mono text-xs text-[#0A2E6E] whitespace-nowrap">
                            {app.registrationCode}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-slate-900">{app.fullName}</p>
                            <p className="text-xs text-slate-500 font-mono">
                              NISN {app.nisn} · {app.originSchool}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-600">
                            {app.track} · {app.majorChoice}
                          </td>
                          <td className="py-3 px-4">
                            <select
                              aria-label={`Ubah status ${app.fullName}`}
                              value={app.status}
                              onChange={(e) => {
                                const nextStatus = e.target.value as PpdbStatus;
                                onUpdateDb((prev) => ({
                                  ...prev,
                                  ppdbApplications: prev.ppdbApplications.map((item) =>
                                    item.id === app.id
                                      ? { ...item, status: nextStatus }
                                      : item
                                  ),
                                }));
                                flash(`Status ${app.fullName} diubah menjadi ${nextStatus}.`);
                              }}
                              className="text-xs font-medium rounded-md border border-slate-300 px-2.5 py-1.5 bg-white"
                            >
                              {PPDB_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              aria-label={`Hapus pendaftar ${app.fullName}`}
                              onClick={() => {
                                onUpdateDb((prev) => ({
                                  ...prev,
                                  ppdbApplications: prev.ppdbApplications.filter(
                                    (i) => i.id !== app.id
                                  ),
                                }));
                                flash('Data pendaftar dihapus.');
                              }}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'pesan' && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#0A2E6E]">
                Pesan Masuk dari Halaman Kontak
              </h3>
              {db.messages.length === 0 ? (
                <p className="text-sm text-slate-600">Belum ada pesan masuk.</p>
              ) : (
                <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                  {db.messages.map((msg) => (
                    <li key={msg.id} className="p-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-slate-500">
                          {msg.topic} · {formatDateId(msg.submittedAt)} · {msg.email}
                        </p>
                        <p className="text-sm font-semibold text-[#0A2E6E] mt-0.5">{msg.name}</p>
                        <p className="text-sm text-slate-700 mt-1">{msg.message}</p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Hapus pesan dari ${msg.name}`}
                        onClick={() => {
                          onUpdateDb((prev) => ({
                            ...prev,
                            messages: prev.messages.filter((m) => m.id !== msg.id),
                          }));
                          flash('Pesan dihapus.');
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {tab === 'cadangkan' && (
            <div className="space-y-6 max-w-2xl">
              <div className="bg-[#F1F6FC] rounded-xl p-5 border border-slate-200 space-y-3">
                <h3 className="text-base font-bold text-[#0A2E6E]">
                  Cadangkan & Pulihkan Data (JSON)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Karena aplikasi ini 100% gratis tanpa server berbayar, seluruh perubahan tersimpan di perangkat ini. Gunakan fitur ekspor untuk menyimpan salinan cadangan atau memindahkan data ke komputer/browser lain.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    Ekspor Cadangan JSON
                  </button>

                  <input
                    ref={importRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportJson}
                    className="hidden"
                    aria-label="Pilih file cadangan JSON"
                  />
                  <button
                    type="button"
                    onClick={() => importRef.current?.click()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#1557B0] bg-white hover:bg-slate-50 text-[#1557B0] text-xs font-semibold"
                  >
                    <Upload className="w-4 h-4" />
                    Impor Cadangan JSON
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">Kembalikan Data Awal</h3>
                <p className="text-xs text-slate-600">
                  Menghapus semua perubahan lokal dan mengembalikan data contoh awal SMK Negeri 1 Lembor Selatan.
                </p>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Kembalikan Data Awal
                  </button>
                ) : (
                  <div className="inline-flex flex-wrap items-center gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                    <span className="text-xs font-medium text-amber-900">
                      Yakin hapus perubahan lokal dan kembalikan data awal?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onResetDemo();
                        setConfirmReset(false);
                        flash('Data berhasil dikembalikan ke kondisi awal SMK Negeri 1 Lembor Selatan.');
                      }}
                      className="px-3 py-1.5 rounded-md bg-red-600 text-white text-xs font-semibold"
                    >
                      Ya, Kembalikan
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { IMAGE_PRESETS } from '../../data/seedData';
import type {
  AchievementItem,
  AgendaItem,
  FacilityItem,
  GalleryCategory,
  GalleryItem,
  HeroSlide,
  NewsArticle,
  NewsCategory,
  ProgramItem,
  SectionId,
  StaffGroup,
  StaffMember,
} from '../../types/school';
import { formatDateId } from '../../utils/schoolLogic';
import { ImagePickerField } from './ImagePickerField';

const SECTION_TARGETS: { value: SectionId; label: string }[] = [
  { value: 'beranda', label: 'Beranda' },
  { value: 'profil', label: 'Profil & Fasilitas' },
  { value: 'berita', label: 'Berita' },
  { value: 'agenda', label: 'Agenda' },
  { value: 'galeri', label: 'Galeri & Prestasi' },
  { value: 'ppdb', label: 'PPDB' },
  { value: 'kontak', label: 'Kontak' },
];

// --- Slider Tab ---
interface SliderTabProps {
  slides: HeroSlide[];
  onChange: (next: HeroSlide[], message: string) => void;
  onFlash: (msg: string) => void;
}

const EMPTY_SLIDE = (): Omit<HeroSlide, 'id'> => ({
  title: '',
  subtitle: '',
  caption: 'Pendidikan Vokasi · Lembor Selatan',
  ctaLabel: 'Daftar PPDB',
  ctaTarget: 'ppdb',
  secondaryLabel: 'Profil Sekolah',
  secondaryTarget: 'profil',
  imageUrl: IMAGE_PRESETS[0].url,
  imageAlt: '',
});

export function SliderTab({ slides, onChange, onFlash }: SliderTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<HeroSlide, 'id'>>(EMPTY_SLIDE);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_SLIDE());
  };

  const handleEdit = (slide: HeroSlide) => {
    setEditingId(slide.id);
    setForm({
      title: slide.title,
      subtitle: slide.subtitle,
      caption: slide.caption,
      ctaLabel: slide.ctaLabel,
      ctaTarget: slide.ctaTarget,
      secondaryLabel: slide.secondaryLabel,
      secondaryTarget: slide.secondaryTarget,
      imageUrl: slide.imageUrl,
      imageAlt: slide.imageAlt,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      onFlash('Judul slider minimal 3 karakter.');
      return;
    }
    const clean: Omit<HeroSlide, 'id'> = {
      ...form,
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      caption: form.caption.trim() || form.title.trim(),
      ctaLabel: form.ctaLabel.trim() || 'Selengkapnya',
      secondaryLabel: form.secondaryLabel.trim() || 'Profil Sekolah',
      imageUrl: form.imageUrl.trim() || IMAGE_PRESETS[0].url,
      imageAlt: form.imageAlt.trim() || form.title.trim(),
    };
    if (editingId) {
      onChange(
        slides.map((s) => (s.id === editingId ? { id: editingId, ...clean } : s)),
        'Slide beranda berhasil diperbarui.'
      );
    } else {
      onChange([...slides, { id: `slide-${Date.now()}`, ...clean }], 'Slide baru ditambahkan.');
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-[#F1F6FC] rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0A2E6E]">
            {editingId ? 'Edit Slide Beranda' : 'Tambah Slide Beranda'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" /> Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Judul utama slide"
            aria-label="Judul utama slide"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={form.caption}
            onChange={(e) => setForm((p) => ({ ...p, caption: e.target.value }))}
            placeholder="Keterangan singkat di atas judul"
            aria-label="Keterangan singkat slide"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>

        <textarea
          rows={2}
          value={form.subtitle}
          onChange={(e) => setForm((p) => ({ ...p, subtitle: e.target.value }))}
          placeholder="Deskripsi singkat di bawah judul..."
          aria-label="Deskripsi slide"
          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={form.ctaLabel}
              onChange={(e) => setForm((p) => ({ ...p, ctaLabel: e.target.value }))}
              placeholder="Tombol utama"
              aria-label="Teks tombol utama"
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            />
            <select
              value={form.ctaTarget}
              onChange={(e) =>
                setForm((p) => ({ ...p, ctaTarget: e.target.value as SectionId }))
              }
              aria-label="Tujuan tombol utama"
              className="px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              {SECTION_TARGETS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={form.secondaryLabel}
              onChange={(e) => setForm((p) => ({ ...p, secondaryLabel: e.target.value }))}
              placeholder="Tombol kedua"
              aria-label="Teks tombol kedua"
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            />
            <select
              value={form.secondaryTarget}
              onChange={(e) =>
                setForm((p) => ({ ...p, secondaryTarget: e.target.value as SectionId }))
              }
              aria-label="Tujuan tombol kedua"
              className="px-2.5 py-2 text-xs rounded-lg border border-slate-300 bg-white"
            >
              {SECTION_TARGETS.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <ImagePickerField
          idPrefix="slide-img"
          label="Foto Latar Slider"
          value={form.imageUrl}
          onChange={(url) => setForm((p) => ({ ...p, imageUrl: url }))}
          onError={onFlash}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
          >
            {editingId ? 'Simpan Perubahan Slide' : (
              <>
                <Plus className="w-4 h-4" /> Tambah Slide
              </>
            )}
          </button>
        </div>
      </form>

      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
        {slides.map((s) => (
          <li key={s.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">{s.caption}</p>
              <p className="text-sm font-semibold text-[#0A2E6E] truncate">{s.title}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Edit slide ${s.title}`}
                onClick={() => handleEdit(s)}
                className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={`Hapus slide ${s.title}`}
                disabled={slides.length <= 1}
                onClick={() => {
                  onChange(
                    slides.filter((item) => item.id !== s.id),
                    'Slide berhasil dihapus.'
                  );
                  if (editingId === s.id) resetForm();
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md disabled:opacity-40"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- News Tab ---
interface NewsTabProps {
  news: NewsArticle[];
  onChange: (next: NewsArticle[], message: string) => void;
  onFlash: (msg: string) => void;
}

const EMPTY_NEWS = (): Omit<NewsArticle, 'id'> => ({
  title: '',
  category: 'Berita',
  date: new Date().toISOString().slice(0, 10),
  author: 'Humas Sekolah',
  readTimeMinutes: 3,
  excerpt: '',
  content: '',
  imageUrl: IMAGE_PRESETS[0].url,
  imageAlt: '',
});

export function NewsTab({ news, onChange, onFlash }: NewsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<NewsArticle, 'id'>>(EMPTY_NEWS);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_NEWS());
  };

  const handleEdit = (article: NewsArticle) => {
    setEditingId(article.id);
    setForm({
      title: article.title,
      category: article.category,
      date: article.date,
      author: article.author,
      readTimeMinutes: article.readTimeMinutes,
      excerpt: article.excerpt,
      content: article.content,
      imageUrl: article.imageUrl,
      imageAlt: article.imageAlt,
      featured: article.featured,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.title.trim().length < 4 || form.excerpt.trim().length < 8) {
      onFlash('Judul minimal 4 karakter dan ringkasan minimal 8 karakter.');
      return;
    }
    const clean: Omit<NewsArticle, 'id'> = {
      ...form,
      title: form.title.trim(),
      author: form.author.trim() || 'Admin Sekolah',
      excerpt: form.excerpt.trim(),
      content: form.content.trim() || form.excerpt.trim(),
      imageUrl: form.imageUrl.trim() || IMAGE_PRESETS[0].url,
      imageAlt: form.imageAlt.trim() || form.title.trim(),
      readTimeMinutes: Math.max(1, Number(form.readTimeMinutes) || 2),
    };
    if (editingId) {
      onChange(
        news.map((n) => (n.id === editingId ? { id: editingId, ...clean } : n)),
        'Artikel berita berhasil diperbarui.'
      );
    } else {
      onChange(
        [{ id: `news-${Date.now()}`, ...clean }, ...news],
        'Artikel berita baru berhasil diterbitkan.'
      );
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-[#F1F6FC] rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0A2E6E]">
            {editingId ? 'Edit Berita / Pengumuman' : 'Tambah Berita / Pengumuman'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" /> Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Judul artikel"
            aria-label="Judul artikel berita"
            className="sm:col-span-2 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <select
            value={form.category}
            onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as NewsCategory }))}
            aria-label="Kategori berita"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          >
            <option value="Berita">Berita</option>
            <option value="Pengumuman">Pengumuman</option>
            <option value="Akademik">Akademik</option>
            <option value="Kegiatan">Kegiatan</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
            aria-label="Tanggal terbit"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={form.author}
            onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
            placeholder="Penulis (mis. Humas Sekolah)"
            aria-label="Penulis berita"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>

        <textarea
          rows={2}
          value={form.excerpt}
          onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
          placeholder="Ringkasan singkat yang tampil di kartu berita..."
          aria-label="Ringkasan berita"
          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
        />

        <textarea
          rows={4}
          value={form.content}
          onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
          placeholder="Isi lengkap artikel (opsional jika sama dengan ringkasan)..."
          aria-label="Isi lengkap berita"
          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
        />

        <ImagePickerField
          idPrefix="news-img"
          label="Foto Ilustrasi Berita"
          value={form.imageUrl}
          onChange={(url) => setForm((p) => ({ ...p, imageUrl: url }))}
          onError={onFlash}
        />

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
          >
            {editingId ? 'Simpan Perubahan Berita' : 'Terbitkan Berita'}
          </button>
        </div>
      </form>

      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
        {news.map((article) => (
          <li key={article.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {article.category} · {formatDateId(article.date)} · {article.author}
              </p>
              <p className="text-sm font-semibold text-[#0A2E6E] truncate">{article.title}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Edit berita ${article.title}`}
                onClick={() => handleEdit(article)}
                className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={`Hapus berita ${article.title}`}
                onClick={() => {
                  onChange(
                    news.filter((n) => n.id !== article.id),
                    'Artikel berita dihapus.'
                  );
                  if (editingId === article.id) resetForm();
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Agenda Tab ---
interface AgendaTabProps {
  agenda: AgendaItem[];
  onChange: (next: AgendaItem[], message: string) => void;
  onFlash: (msg: string) => void;
}

const EMPTY_AGENDA = (): Omit<AgendaItem, 'id'> => ({
  title: '',
  date: '2026-03-10',
  time: '08.00 – 12.00 WITA',
  location: 'Aula Utama Sekolah',
  category: 'Akademik',
  organizer: 'Admin Sekolah',
  description: '',
});

export function AgendaTab({ agenda, onChange, onFlash }: AgendaTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<AgendaItem, 'id'>>(EMPTY_AGENDA);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_AGENDA());
  };

  const handleEdit = (item: AgendaItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      date: item.date,
      time: item.time,
      location: item.location,
      category: item.category,
      organizer: item.organizer,
      description: item.description,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      onFlash('Judul agenda wajib diisi.');
      return;
    }
    const clean: Omit<AgendaItem, 'id'> = {
      ...form,
      title: form.title.trim(),
      time: form.time.trim() || '08.00 – 12.00 WITA',
      location: form.location.trim() || 'Lingkungan Sekolah',
      organizer: form.organizer.trim() || 'Admin Sekolah',
      description:
        form.description.trim() ||
        `Kegiatan ${form.title.trim()} bertempat di ${form.location.trim() || 'sekolah'}.`,
    };
    if (editingId) {
      onChange(
        agenda.map((a) => (a.id === editingId ? { id: editingId, ...clean } : a)),
        'Agenda berhasil diperbarui.'
      );
    } else {
      onChange([...agenda, { id: `ag-${Date.now()}`, ...clean }], 'Agenda baru ditambahkan.');
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-[#F1F6FC] rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0A2E6E]">
            {editingId ? 'Edit Agenda Sekolah' : 'Tambah Agenda Sekolah'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" /> Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Nama agenda kegiatan"
            aria-label="Nama agenda"
            className="sm:col-span-2 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
            aria-label="Tanggal agenda"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={form.time}
            onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
            placeholder="08.00 – 12.00 WITA"
            aria-label="Waktu agenda"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={form.location}
            onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
            placeholder="Lokasi kegiatan"
            aria-label="Lokasi agenda"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={form.category}
              onChange={(e) =>
                setForm((p) => ({ ...p, category: e.target.value as AgendaItem['category'] }))
              }
              aria-label="Kategori agenda"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="Akademik">Akademik</option>
              <option value="Kesiswaan">Kesiswaan</option>
              <option value="PPDB">PPDB</option>
              <option value="Rapat">Rapat</option>
            </select>
            <input
              type="text"
              value={form.organizer}
              onChange={(e) => setForm((p) => ({ ...p, organizer: e.target.value }))}
              placeholder="Penyelenggara"
              aria-label="Penyelenggara agenda"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Keterangan singkat agenda..."
            aria-label="Deskripsi agenda"
            className="sm:col-span-2 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
          >
            {editingId ? 'Simpan Perubahan Agenda' : 'Tambah Agenda'}
          </button>
        </div>
      </form>

      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
        {agenda.map((item) => (
          <li key={item.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">
                {item.category} · {formatDateId(item.date)} · {item.location}
              </p>
              <p className="text-sm font-semibold text-[#0A2E6E] truncate">{item.title}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Edit agenda ${item.title}`}
                onClick={() => handleEdit(item)}
                className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={`Hapus agenda ${item.title}`}
                onClick={() => {
                  onChange(
                    agenda.filter((a) => a.id !== item.id),
                    'Agenda dihapus.'
                  );
                  if (editingId === item.id) resetForm();
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Staff (GTK) Tab ---
interface StaffTabProps {
  staff: StaffMember[];
  onChange: (next: StaffMember[], message: string) => void;
  onFlash: (msg: string) => void;
}

const EMPTY_STAFF = (): Omit<StaffMember, 'id'> => ({
  name: '',
  nip: '',
  role: '',
  subject: '',
  group: 'Guru',
  education: 'S1 Pendidikan',
  experienceYears: 5,
});

export function StaffTab({ staff, onChange, onFlash }: StaffTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<StaffMember, 'id'>>(EMPTY_STAFF);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_STAFF());
  };

  const handleEdit = (m: StaffMember) => {
    setEditingId(m.id);
    setForm({
      name: m.name,
      nip: m.nip,
      role: m.role,
      subject: m.subject,
      group: m.group,
      education: m.education,
      experienceYears: m.experienceYears,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 3 || form.role.trim().length < 2) {
      onFlash('Nama dan jabatan GTK wajib diisi.');
      return;
    }
    const clean: Omit<StaffMember, 'id'> = {
      ...form,
      name: form.name.trim(),
      nip: form.nip.trim() || '-',
      role: form.role.trim(),
      subject: form.subject.trim() || '-',
      education: form.education.trim() || 'S1',
      experienceYears: Math.max(0, Number(form.experienceYears) || 0),
    };
    if (editingId) {
      onChange(
        staff.map((s) => (s.id === editingId ? { id: editingId, ...clean } : s)),
        'Data GTK berhasil diperbarui.'
      );
    } else {
      onChange([...staff, { id: `gtk-${Date.now()}`, ...clean }], 'Data GTK berhasil ditambahkan.');
    }
    resetForm();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="bg-[#F1F6FC] rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[#0A2E6E]">
            {editingId ? 'Edit Guru / Tenaga Kependidikan' : 'Tambah Guru / Tenaga Kependidikan'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <X className="w-3.5 h-3.5" /> Batal Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            placeholder="Nama lengkap & gelar"
            aria-label="Nama guru atau staf"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={form.nip}
            onChange={(e) => setForm((p) => ({ ...p, nip: e.target.value }))}
            placeholder="NIP / NUPTK (opsional)"
            aria-label="NIP GTK"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
          />
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
            placeholder="Jabatan (mis. Ketua Program TKJ)"
            aria-label="Jabatan GTK"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
            placeholder="Mata pelajaran / bidang"
            aria-label="Bidang GTK"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <select
            value={form.group}
            onChange={(e) => setForm((p) => ({ ...p, group: e.target.value as StaffGroup }))}
            aria-label="Kelompok GTK"
            className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          >
            <option value="Pimpinan">Pimpinan</option>
            <option value="Guru">Guru</option>
            <option value="Tenaga Kependidikan">Tenaga Kependidikan</option>
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={form.education}
              onChange={(e) => setForm((p) => ({ ...p, education: e.target.value }))}
              placeholder="Pendidikan (mis. S1)"
              aria-label="Pendidikan terakhir"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="number"
              min={0}
              max={60}
              value={form.experienceYears}
              onChange={(e) => setForm((p) => ({ ...p, experienceYears: Number(e.target.value) }))}
              placeholder="Thn mengabdi"
              aria-label="Tahun pengalaman"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
          >
            {editingId ? 'Simpan Perubahan GTK' : 'Tambah GTK'}
          </button>
        </div>
      </form>

      <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
        {staff.map((m) => (
          <li key={m.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0A2E6E] truncate">{m.name}</p>
              <p className="text-xs text-slate-500">
                {m.group} · {m.role} · {m.subject}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label={`Edit GTK ${m.name}`}
                onClick={() => handleEdit(m)}
                className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={`Hapus GTK ${m.name}`}
                onClick={() => {
                  onChange(
                    staff.filter((s) => s.id !== m.id),
                    'Data GTK dihapus.'
                  );
                  if (editingId === m.id) resetForm();
                }}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// --- Facilities & Programs Tab ---
interface FacilitiesProgramsTabProps {
  facilities: FacilityItem[];
  programs: ProgramItem[];
  onChangeFacilities: (next: FacilityItem[], message: string) => void;
  onChangePrograms: (next: ProgramItem[], message: string) => void;
  onFlash: (msg: string) => void;
}

const EMPTY_FAC = (): Omit<FacilityItem, 'id'> => ({
  name: '',
  category: 'Praktik',
  capacity: '32 siswa',
  description: '',
  imageUrl: IMAGE_PRESETS[2].url,
  imageAlt: '',
});

const EMPTY_PROG = (count: number): Omit<ProgramItem, 'id'> => ({
  number: String(count + 1).padStart(2, '0'),
  title: '',
  schedule: 'Teori & Praktik Laboratorium',
  description: '',
  outcome: '',
});

export function FacilitiesProgramsTab({
  facilities,
  programs,
  onChangeFacilities,
  onChangePrograms,
  onFlash,
}: FacilitiesProgramsTabProps) {
  const [facEditId, setFacEditId] = useState<string | null>(null);
  const [facForm, setFacForm] = useState<Omit<FacilityItem, 'id'>>(EMPTY_FAC);
  const [progEditId, setProgEditId] = useState<string | null>(null);
  const [progForm, setProgForm] = useState<Omit<ProgramItem, 'id'>>(() =>
    EMPTY_PROG(programs.length)
  );

  const handleSaveFac = (e: FormEvent) => {
    e.preventDefault();
    if (facForm.name.trim().length < 3) {
      onFlash('Nama fasilitas minimal 3 karakter.');
      return;
    }
    const clean: Omit<FacilityItem, 'id'> = {
      ...facForm,
      name: facForm.name.trim(),
      category: facForm.category.trim() || 'Umum',
      capacity: facForm.capacity.trim() || '-',
      description: facForm.description.trim() || facForm.name.trim(),
      imageUrl: facForm.imageUrl || IMAGE_PRESETS[2].url,
      imageAlt: facForm.imageAlt?.trim() || facForm.name.trim(),
    };
    if (facEditId) {
      onChangeFacilities(
        facilities.map((f) => (f.id === facEditId ? { id: facEditId, ...clean } : f)),
        'Data fasilitas berhasil diperbarui.'
      );
    } else {
      onChangeFacilities(
        [...facilities, { id: `fac-${Date.now()}`, ...clean }],
        'Fasilitas baru ditambahkan.'
      );
    }
    setFacEditId(null);
    setFacForm(EMPTY_FAC());
  };

  const handleSaveProg = (e: FormEvent) => {
    e.preventDefault();
    if (progForm.title.trim().length < 3) {
      onFlash('Nama program keahlian minimal 3 karakter.');
      return;
    }
    const clean: Omit<ProgramItem, 'id'> = {
      number: progForm.number.trim() || String(programs.length + 1).padStart(2, '0'),
      title: progForm.title.trim(),
      schedule: progForm.schedule.trim() || 'Teori & Praktik',
      description: progForm.description.trim() || progForm.title.trim(),
      outcome: progForm.outcome.trim() || 'Siap kerja & berwirausaha.',
    };
    if (progEditId) {
      onChangePrograms(
        programs.map((p) => (p.id === progEditId ? { id: progEditId, ...clean } : p)),
        'Program keahlian berhasil diperbarui.'
      );
    } else {
      onChangePrograms(
        [...programs, { id: `prog-${Date.now()}`, ...clean }],
        'Program keahlian baru ditambahkan.'
      );
    }
    setProgEditId(null);
    setProgForm(EMPTY_PROG(programs.length + (progEditId ? 0 : 1)));
  };

  return (
    <div className="space-y-8">
      {/* Fasilitas */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#0A2E6E]">Fasilitas Sekolah</h3>
        <form
          onSubmit={handleSaveFac}
          className="bg-[#F1F6FC] rounded-xl p-4 border border-slate-200 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#0A2E6E]">
              {facEditId ? 'Edit Fasilitas' : 'Tambah Fasilitas'}
            </p>
            {facEditId && (
              <button
                type="button"
                onClick={() => {
                  setFacEditId(null);
                  setFacForm(EMPTY_FAC());
                }}
                className="text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={facForm.name}
              onChange={(e) => setFacForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Nama fasilitas"
              aria-label="Nama fasilitas"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={facForm.category}
              onChange={(e) => setFacForm((p) => ({ ...p, category: e.target.value }))}
              placeholder="Kategori (mis. Praktik TKJ)"
              aria-label="Kategori fasilitas"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={facForm.capacity}
              onChange={(e) => setFacForm((p) => ({ ...p, capacity: e.target.value }))}
              placeholder="Kapasitas (mis. 32 siswa)"
              aria-label="Kapasitas fasilitas"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <textarea
            rows={2}
            value={facForm.description}
            onChange={(e) => setFacForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Deskripsi singkat fasilitas..."
            aria-label="Deskripsi fasilitas"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <ImagePickerField
            idPrefix="fac-img"
            label="Foto Fasilitas"
            value={facForm.imageUrl || IMAGE_PRESETS[2].url}
            onChange={(url) => setFacForm((p) => ({ ...p, imageUrl: url }))}
            onError={onFlash}
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
            >
              {facEditId ? 'Simpan Fasilitas' : 'Tambah Fasilitas'}
            </button>
          </div>
        </form>

        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
          {facilities.map((f) => (
            <li key={f.id} className="p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0A2E6E] truncate">{f.name}</p>
                <p className="text-xs text-slate-500">
                  {f.category} · {f.capacity}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label={`Edit fasilitas ${f.name}`}
                  onClick={() => {
                    setFacEditId(f.id);
                    setFacForm({
                      name: f.name,
                      category: f.category,
                      capacity: f.capacity,
                      description: f.description,
                      imageUrl: f.imageUrl || IMAGE_PRESETS[2].url,
                      imageAlt: f.imageAlt || f.name,
                    });
                  }}
                  className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Hapus fasilitas ${f.name}`}
                  onClick={() =>
                    onChangeFacilities(
                      facilities.filter((item) => item.id !== f.id),
                      'Fasilitas dihapus.'
                    )
                  }
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Program Keahlian */}
      <div className="space-y-4 pt-6 border-t border-slate-200">
        <h3 className="text-base font-bold text-[#0A2E6E]">
          Program Keahlian / Jurusan (Halaman Profil)
        </h3>
        <form
          onSubmit={handleSaveProg}
          className="bg-[#F1F6FC] rounded-xl p-4 border border-slate-200 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#0A2E6E]">
              {progEditId ? 'Edit Program Keahlian' : 'Tambah Program Keahlian'}
            </p>
            {progEditId && (
              <button
                type="button"
                onClick={() => {
                  setProgEditId(null);
                  setProgForm(EMPTY_PROG(programs.length));
                }}
                className="text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <input
              type="text"
              value={progForm.number}
              onChange={(e) => setProgForm((p) => ({ ...p, number: e.target.value }))}
              placeholder="01"
              aria-label="Nomor urut program"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
            />
            <input
              type="text"
              value={progForm.title}
              onChange={(e) => setProgForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Nama program keahlian"
              aria-label="Nama program keahlian"
              className="sm:col-span-2 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={progForm.schedule}
              onChange={(e) => setProgForm((p) => ({ ...p, schedule: e.target.value }))}
              placeholder="Metode / jadwal"
              aria-label="Metode belajar program"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <textarea
            rows={2}
            value={progForm.description}
            onChange={(e) => setProgForm((p) => ({ ...p, description: e.target.value }))}
            placeholder="Materi pokok yang dipelajari..."
            aria-label="Deskripsi program keahlian"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={progForm.outcome}
            onChange={(e) => setProgForm((p) => ({ ...p, outcome: e.target.value }))}
            placeholder="Peluang kerja / capaian lulusan"
            aria-label="Capaian lulusan"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
            >
              {progEditId ? 'Simpan Program' : 'Tambah Program'}
            </button>
          </div>
        </form>

        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
          {programs.map((p) => (
            <li key={p.id} className="p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0A2E6E] truncate">
                  {p.number}. {p.title}
                </p>
                <p className="text-xs text-slate-500">{p.schedule}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label={`Edit program ${p.title}`}
                  onClick={() => {
                    setProgEditId(p.id);
                    setProgForm({
                      number: p.number,
                      title: p.title,
                      schedule: p.schedule,
                      description: p.description,
                      outcome: p.outcome,
                    });
                  }}
                  className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Hapus program ${p.title}`}
                  onClick={() =>
                    onChangePrograms(
                      programs.filter((item) => item.id !== p.id),
                      'Program keahlian dihapus.'
                    )
                  }
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// --- Gallery & Achievements Tab ---
interface GalleryAchievementsTabProps {
  gallery: GalleryItem[];
  achievements: AchievementItem[];
  onChangeGallery: (next: GalleryItem[], message: string) => void;
  onChangeAchievements: (next: AchievementItem[], message: string) => void;
  onFlash: (msg: string) => void;
}

const EMPTY_GAL = (): Omit<GalleryItem, 'id'> => ({
  title: '',
  category: 'Kegiatan',
  date: new Date().toISOString().slice(0, 10),
  photographer: 'Humas Sekolah',
  caption: '',
  imageUrl: IMAGE_PRESETS[1].url,
  imageAlt: '',
});

const EMPTY_ACH = (): Omit<AchievementItem, 'id'> => ({
  year: 2026,
  title: '',
  studentName: '',
  level: 'Kabupaten/Kota',
  rank: 'Juara 1',
  field: 'Kejuruan',
});

export function GalleryAchievementsTab({
  gallery,
  achievements,
  onChangeGallery,
  onChangeAchievements,
  onFlash,
}: GalleryAchievementsTabProps) {
  const [galEditId, setGalEditId] = useState<string | null>(null);
  const [galForm, setGalForm] = useState<Omit<GalleryItem, 'id'>>(EMPTY_GAL);
  const [achEditId, setAchEditId] = useState<string | null>(null);
  const [achForm, setAchForm] = useState<Omit<AchievementItem, 'id'>>(EMPTY_ACH);

  const handleSaveGal = (e: FormEvent) => {
    e.preventDefault();
    if (galForm.title.trim().length < 3) {
      onFlash('Judul foto galeri minimal 3 karakter.');
      return;
    }
    const clean: Omit<GalleryItem, 'id'> = {
      ...galForm,
      title: galForm.title.trim(),
      photographer: galForm.photographer.trim() || 'Humas Sekolah',
      caption: galForm.caption.trim() || galForm.title.trim(),
      imageUrl: galForm.imageUrl || IMAGE_PRESETS[1].url,
      imageAlt: galForm.imageAlt.trim() || galForm.title.trim(),
    };
    if (galEditId) {
      onChangeGallery(
        gallery.map((g) => (g.id === galEditId ? { id: galEditId, ...clean } : g)),
        'Foto galeri berhasil diperbarui.'
      );
    } else {
      onChangeGallery(
        [{ id: `gal-${Date.now()}`, ...clean }, ...gallery],
        'Foto baru ditambahkan ke galeri.'
      );
    }
    setGalEditId(null);
    setGalForm(EMPTY_GAL());
  };

  const handleSaveAch = (e: FormEvent) => {
    e.preventDefault();
    if (achForm.title.trim().length < 3 || achForm.studentName.trim().length < 2) {
      onFlash('Nama lomba dan nama siswa/tim wajib diisi.');
      return;
    }
    const clean: Omit<AchievementItem, 'id'> = {
      ...achForm,
      year: Number(achForm.year) || new Date().getFullYear(),
      title: achForm.title.trim(),
      studentName: achForm.studentName.trim(),
      rank: achForm.rank.trim() || 'Juara',
      field: achForm.field.trim() || 'Umum',
    };
    if (achEditId) {
      onChangeAchievements(
        achievements.map((a) => (a.id === achEditId ? { id: achEditId, ...clean } : a)),
        'Data prestasi berhasil diperbarui.'
      );
    } else {
      onChangeAchievements(
        [{ id: `ach-${Date.now()}`, ...clean }, ...achievements],
        'Prestasi baru ditambahkan.'
      );
    }
    setAchEditId(null);
    setAchForm(EMPTY_ACH());
  };

  return (
    <div className="space-y-8">
      {/* Galeri */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-[#0A2E6E]">Galeri Foto Sekolah</h3>
        <form
          onSubmit={handleSaveGal}
          className="bg-[#F1F6FC] rounded-xl p-4 border border-slate-200 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#0A2E6E]">
              {galEditId ? 'Edit Foto Galeri' : 'Tambah Foto Galeri'}
            </p>
            {galEditId && (
              <button
                type="button"
                onClick={() => {
                  setGalEditId(null);
                  setGalForm(EMPTY_GAL());
                }}
                className="text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={galForm.title}
              onChange={(e) => setGalForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Judul foto"
              aria-label="Judul foto galeri"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <select
              value={galForm.category}
              onChange={(e) =>
                setGalForm((p) => ({ ...p, category: e.target.value as GalleryCategory }))
              }
              aria-label="Kategori foto galeri"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="Kegiatan">Kegiatan</option>
              <option value="Fasilitas">Fasilitas</option>
              <option value="Prestasi">Prestasi</option>
              <option value="Ekstrakurikuler">Ekstrakurikuler</option>
            </select>
            <input
              type="date"
              value={galForm.date}
              onChange={(e) => setGalForm((p) => ({ ...p, date: e.target.value }))}
              aria-label="Tanggal foto"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <input
            type="text"
            value={galForm.caption}
            onChange={(e) => setGalForm((p) => ({ ...p, caption: e.target.value }))}
            placeholder="Keterangan singkat foto..."
            aria-label="Keterangan foto"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <ImagePickerField
            idPrefix="gal-img"
            label="Pilih / Unggah Foto"
            value={galForm.imageUrl}
            onChange={(url) => setGalForm((p) => ({ ...p, imageUrl: url }))}
            onError={onFlash}
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
            >
              {galEditId ? 'Simpan Foto' : 'Tambah Foto'}
            </button>
          </div>
        </form>

        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
          {gallery.map((g) => (
            <li key={g.id} className="p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0A2E6E] truncate">{g.title}</p>
                <p className="text-xs text-slate-500">
                  {g.category} · {formatDateId(g.date)}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label={`Edit foto ${g.title}`}
                  onClick={() => {
                    setGalEditId(g.id);
                    setGalForm({
                      title: g.title,
                      category: g.category,
                      date: g.date,
                      photographer: g.photographer,
                      caption: g.caption,
                      imageUrl: g.imageUrl,
                      imageAlt: g.imageAlt,
                    });
                  }}
                  className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Hapus foto ${g.title}`}
                  onClick={() =>
                    onChangeGallery(
                      gallery.filter((item) => item.id !== g.id),
                      'Foto galeri dihapus.'
                    )
                  }
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Prestasi */}
      <div className="space-y-4 pt-6 border-t border-slate-200">
        <h3 className="text-base font-bold text-[#0A2E6E]">Data Prestasi Sekolah</h3>
        <form
          onSubmit={handleSaveAch}
          className="bg-[#F1F6FC] rounded-xl p-4 border border-slate-200 space-y-3"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold text-[#0A2E6E]">
              {achEditId ? 'Edit Prestasi' : 'Tambah Prestasi'}
            </p>
            {achEditId && (
              <button
                type="button"
                onClick={() => {
                  setAchEditId(null);
                  setAchForm(EMPTY_ACH());
                }}
                className="text-xs font-semibold text-slate-600"
              >
                Batal
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={achForm.title}
              onChange={(e) => setAchForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Nama lomba / ajang"
              aria-label="Nama lomba"
              className="sm:col-span-2 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="number"
              min={2000}
              max={2100}
              value={achForm.year}
              onChange={(e) => setAchForm((p) => ({ ...p, year: Number(e.target.value) }))}
              placeholder="Tahun"
              aria-label="Tahun prestasi"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
            />
            <input
              type="text"
              value={achForm.studentName}
              onChange={(e) => setAchForm((p) => ({ ...p, studentName: e.target.value }))}
              placeholder="Nama siswa / tim"
              aria-label="Nama siswa peraih prestasi"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <select
              value={achForm.level}
              onChange={(e) =>
                setAchForm((p) => ({
                  ...p,
                  level: e.target.value as AchievementItem['level'],
                }))
              }
              aria-label="Tingkat prestasi"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="Kabupaten/Kota">Kabupaten/Kota</option>
              <option value="Provinsi">Provinsi</option>
              <option value="Nasional">Nasional</option>
              <option value="Internasional">Internasional</option>
            </select>
            <input
              type="text"
              value={achForm.rank}
              onChange={(e) => setAchForm((p) => ({ ...p, rank: e.target.value }))}
              placeholder="Peringkat (mis. Juara 1)"
              aria-label="Peringkat prestasi"
              className="px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <input
            type="text"
            value={achForm.field}
            onChange={(e) => setAchForm((p) => ({ ...p, field: e.target.value }))}
            placeholder="Bidang (mis. Teknologi Informasi, Seni, Olahraga)"
            aria-label="Bidang prestasi"
            className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-xs font-semibold"
            >
              {achEditId ? 'Simpan Prestasi' : 'Tambah Prestasi'}
            </button>
          </div>
        </form>

        <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
          {achievements.map((a) => (
            <li key={a.id} className="p-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0A2E6E] truncate">
                  {a.rank} — {a.title}
                </p>
                <p className="text-xs text-slate-500">
                  {a.year} · {a.level} · {a.studentName}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label={`Edit prestasi ${a.title}`}
                  onClick={() => {
                    setAchEditId(a.id);
                    setAchForm({
                      year: a.year,
                      title: a.title,
                      studentName: a.studentName,
                      level: a.level,
                      rank: a.rank,
                      field: a.field,
                    });
                  }}
                  className="p-2 text-[#1557B0] hover:bg-[#F1F6FC] rounded-md"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={`Hapus prestasi ${a.title}`}
                  onClick={() =>
                    onChangeAchievements(
                      achievements.filter((item) => item.id !== a.id),
                      'Data prestasi dihapus.'
                    )
                  }
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import type {
  AgendaItem,
  ContactMessage,
  GalleryCategory,
  GalleryItem,
  NewsArticle,
  NewsCategory,
  PpdbApplication,
  PpdbTrack,
  SchoolDatabase,
  StaffGroup,
  StaffMember,
} from '../types/school';

export const STORAGE_KEY = 'smkn1_lembor_selatan_db_v1';

export interface PpdbFormInput {
  fullName: string;
  nisn: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan' | '';
  originSchool: string;
  track: PpdbTrack | '';
  majorChoice: string;
  parentName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  topic: 'Informasi Umum' | 'PPDB' | 'Kunjungan Sekolah' | 'Kerja Sama';
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+62|62|0)[0-9]{8,13}$/;
const NISN_RE = /^[0-9]{10}$/;

export function normalizePhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, '');
}

export function validatePpdbForm(
  input: PpdbFormInput,
  existingApplications: Pick<PpdbApplication, 'nisn'>[] = []
): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.fullName.trim().length < 3) {
    errors.fullName = 'Nama lengkap minimal 3 karakter.';
  }

  const cleanNisn = input.nisn.trim();
  if (!NISN_RE.test(cleanNisn)) {
    errors.nisn = 'NISN harus terdiri dari tepat 10 angka.';
  } else if (existingApplications.some((item) => item.nisn === cleanNisn)) {
    errors.nisn = 'NISN ini sudah terdaftar. Gunakan menu Cek Status Pendaftaran.';
  }

  if (!input.birthDate.trim()) {
    errors.birthDate = 'Tanggal lahir wajib diisi.';
  } else {
    const parsed = new Date(input.birthDate);
    if (Number.isNaN(parsed.getTime())) {
      errors.birthDate = 'Format tanggal lahir tidak valid.';
    } else if (parsed.getFullYear() < 2004 || parsed.getFullYear() > 2015) {
      errors.birthDate = 'Tahun lahir calon siswa SMK umumnya antara 2004–2015.';
    }
  }

  if (!input.gender) {
    errors.gender = 'Pilih jenis kelamin.';
  }

  if (input.originSchool.trim().length < 3) {
    errors.originSchool = 'Nama sekolah asal wajib diisi.';
  }

  if (!input.track) {
    errors.track = 'Pilih jalur pendaftaran.';
  }

  if (!input.majorChoice) {
    errors.majorChoice = 'Pilih peminatan utama.';
  }

  if (input.parentName.trim().length < 3) {
    errors.parentName = 'Nama orang tua/wali minimal 3 karakter.';
  }

  if (!PHONE_RE.test(normalizePhone(input.phone))) {
    errors.phone = 'Masukkan nomor HP/WhatsApp Indonesia yang valid (mis. 081234567890).';
  }

  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (input.address.trim().length < 8) {
    errors.address = 'Alamat domisili lengkap minimal 8 karakter.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Nama lengkap wajib diisi.';
  }

  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }

  if (input.phone.trim() && !PHONE_RE.test(normalizePhone(input.phone))) {
    errors.phone = 'Format nomor telepon tidak valid.';
  }

  if (input.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter agar dapat kami tindak lanjuti.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function generateRegistrationCode(
  year: string,
  existingCount: number
): string {
  const safeYear = year.replace(/[^0-9]/g, '').slice(0, 4) || '2026';
  const sequence = String(existingCount + 1).padStart(4, '0');
  return `PPDB-${safeYear}-${sequence}`;
}

export function filterNews(
  items: NewsArticle[],
  category: 'Semua' | NewsCategory,
  query: string
): NewsArticle[] {
  const q = query.trim().toLowerCase();
  return items
    .filter((item) => category === 'Semua' || item.category === category)
    .filter((item) => {
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function filterStaff(
  items: StaffMember[],
  group: 'Semua' | StaffGroup,
  query: string
): StaffMember[] {
  const q = query.trim().toLowerCase();
  return items
    .filter((item) => group === 'Semua' || item.group === group)
    .filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
      );
    });
}

export function filterGallery(
  items: GalleryItem[],
  category: 'Semua' | GalleryCategory
): GalleryItem[] {
  if (category === 'Semua') return items;
  return items.filter((item) => item.category === category);
}

export function findPpdbApplication(
  applications: PpdbApplication[],
  keyword: string
): PpdbApplication | null {
  const q = keyword.trim().toLowerCase();
  if (!q) return null;
  return (
    applications.find(
      (item) =>
        item.registrationCode.toLowerCase() === q ||
        item.nisn.toLowerCase() === q
    ) ?? null
  );
}

export interface SearchResultItem {
  id: string;
  type: 'Berita' | 'Agenda' | 'GTK' | 'Fasilitas' | 'Prestasi';
  title: string;
  subtitle: string;
  targetSection: 'berita' | 'agenda' | 'profil' | 'galeri';
  rawId: string;
}

export function searchSchoolContent(
  db: Pick<SchoolDatabase, 'news' | 'agenda' | 'staff' | 'facilities' | 'achievements'>,
  keyword: string
): SearchResultItem[] {
  const q = keyword.trim().toLowerCase();
  if (q.length < 2) return [];

  const results: SearchResultItem[] = [];

  for (const item of db.news) {
    if (
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    ) {
      results.push({
        id: `news-${item.id}`,
        type: 'Berita',
        title: item.title,
        subtitle: `${item.category} · ${formatDateId(item.date)}`,
        targetSection: 'berita',
        rawId: item.id,
      });
    }
  }

  for (const item of db.agenda) {
    if (
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    ) {
      results.push({
        id: `agenda-${item.id}`,
        type: 'Agenda',
        title: item.title,
        subtitle: `${formatDateId(item.date)} · ${item.location}`,
        targetSection: 'agenda',
        rawId: item.id,
      });
    }
  }

  for (const item of db.staff) {
    if (
      item.name.toLowerCase().includes(q) ||
      item.role.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q)
    ) {
      results.push({
        id: `staff-${item.id}`,
        type: 'GTK',
        title: item.name,
        subtitle: `${item.role} · ${item.subject}`,
        targetSection: 'profil',
        rawId: item.id,
      });
    }
  }

  for (const item of db.facilities) {
    if (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    ) {
      results.push({
        id: `fac-${item.id}`,
        type: 'Fasilitas',
        title: item.name,
        subtitle: `${item.category} · Kapasitas ${item.capacity}`,
        targetSection: 'profil',
        rawId: item.id,
      });
    }
  }

  for (const item of db.achievements) {
    if (
      item.title.toLowerCase().includes(q) ||
      item.studentName.toLowerCase().includes(q) ||
      item.field.toLowerCase().includes(q)
    ) {
      results.push({
        id: `ach-${item.id}`,
        type: 'Prestasi',
        title: item.title,
        subtitle: `${item.rank} (${item.level}) · ${item.studentName}`,
        targetSection: 'galeri',
        rawId: item.id,
      });
    }
  }

  return results.slice(0, 12);
}

const MONTH_NAMES = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function formatDateId(isoDate: string): string {
  const parts = isoDate.slice(0, 10).split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const monthLabel = MONTH_NAMES[month - 1];
  if (!monthLabel) return isoDate;
  return `${day} ${monthLabel} ${year}`;
}

export function sortAgendaUpcoming(items: AgendaItem[]): AgendaItem[] {
  return [...items].sort((a, b) => a.date.localeCompare(b.date));
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (str.includes('"') || str.includes(',') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildPpdbCsv(applications: PpdbApplication[]): string {
  const headers = [
    'Kode Pendaftaran',
    'Tanggal Daftar',
    'Nama Lengkap',
    'NISN',
    'Tanggal Lahir',
    'Jenis Kelamin',
    'Asal Sekolah',
    'Jalur',
    'Peminatan',
    'Orang Tua/Wali',
    'No. HP/WA',
    'Email',
    'Alamat',
    'Status',
  ];
  const rows = applications.map((a) =>
    [
      a.registrationCode,
      a.submittedAt,
      a.fullName,
      a.nisn,
      a.birthDate,
      a.gender,
      a.originSchool,
      a.track,
      a.majorChoice,
      a.parentName,
      a.phone,
      a.email,
      a.address,
      a.status,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

export function loadDatabaseFromStorage(
  fallback: SchoolDatabase,
  storage?: Pick<Storage, 'getItem'>
): SchoolDatabase {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return fallback;
  try {
    const raw = target.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<SchoolDatabase>;
    if (!parsed || typeof parsed !== 'object' || !parsed.settings || !Array.isArray(parsed.news)) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      settings: {
        ...fallback.settings,
        ...parsed.settings,
        missions:
          Array.isArray(parsed.settings?.missions) && parsed.settings.missions.length > 0
            ? parsed.settings.missions
            : fallback.settings.missions,
        majors:
          Array.isArray(parsed.settings?.majors) && parsed.settings.majors.length > 0
            ? parsed.settings.majors
            : fallback.settings.majors,
      },
      slides: Array.isArray(parsed.slides) && parsed.slides.length > 0 ? parsed.slides : fallback.slides,
      staff: Array.isArray(parsed.staff) ? parsed.staff : fallback.staff,
      news: Array.isArray(parsed.news) ? parsed.news : fallback.news,
      agenda: Array.isArray(parsed.agenda) ? parsed.agenda : fallback.agenda,
      facilities: Array.isArray(parsed.facilities) ? parsed.facilities : fallback.facilities,
      programs: Array.isArray(parsed.programs) ? parsed.programs : fallback.programs,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : fallback.gallery,
      achievements: Array.isArray(parsed.achievements) ? parsed.achievements : fallback.achievements,
      ppdbApplications: Array.isArray(parsed.ppdbApplications)
        ? parsed.ppdbApplications
        : fallback.ppdbApplications,
      messages: Array.isArray(parsed.messages) ? parsed.messages : fallback.messages,
    };
  } catch {
    return fallback;
  }
}

export function parseBackupJson(
  rawJson: string,
  fallback: SchoolDatabase
): { ok: true; data: SchoolDatabase } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<SchoolDatabase>;
    if (!parsed || typeof parsed !== 'object' || !parsed.settings || !Array.isArray(parsed.news)) {
      return {
        ok: false,
        error: 'Format file cadangan tidak valid. Pastikan file berasal dari tombol Cadangkan JSON.',
      };
    }
    const merged: SchoolDatabase = {
      ...fallback,
      ...parsed,
      settings: {
        ...fallback.settings,
        ...parsed.settings,
        missions:
          Array.isArray(parsed.settings.missions) && parsed.settings.missions.length > 0
            ? parsed.settings.missions
            : fallback.settings.missions,
        majors:
          Array.isArray(parsed.settings.majors) && parsed.settings.majors.length > 0
            ? parsed.settings.majors
            : fallback.settings.majors,
      },
      slides:
        Array.isArray(parsed.slides) && parsed.slides.length > 0
          ? parsed.slides
          : fallback.slides,
      staff: Array.isArray(parsed.staff) ? parsed.staff : fallback.staff,
      news: Array.isArray(parsed.news) ? parsed.news : fallback.news,
      agenda: Array.isArray(parsed.agenda) ? parsed.agenda : fallback.agenda,
      facilities: Array.isArray(parsed.facilities) ? parsed.facilities : fallback.facilities,
      programs: Array.isArray(parsed.programs) ? parsed.programs : fallback.programs,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : fallback.gallery,
      achievements: Array.isArray(parsed.achievements)
        ? parsed.achievements
        : fallback.achievements,
      ppdbApplications: Array.isArray(parsed.ppdbApplications)
        ? parsed.ppdbApplications
        : fallback.ppdbApplications,
      messages: Array.isArray(parsed.messages) ? parsed.messages : fallback.messages,
    };
    return { ok: true, data: merged };
  } catch {
    return { ok: false, error: 'Gagal membaca file JSON. Pastikan isi file tidak rusak.' };
  }
}

export function saveDatabaseToStorage(
  db: SchoolDatabase,
  storage?: Pick<Storage, 'setItem'>
): boolean {
  const target = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!target) return false;
  try {
    target.setItem(STORAGE_KEY, JSON.stringify(db));
    return true;
  } catch {
    return false;
  }
}

export function createMessageRecord(
  input: ContactFormInput,
  id: string,
  submittedAt: string
): ContactMessage {
  return {
    id,
    submittedAt,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    topic: input.topic,
    message: input.message.trim(),
  };
}

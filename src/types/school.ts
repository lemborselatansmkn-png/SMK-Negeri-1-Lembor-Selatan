export type NewsCategory = 'Berita' | 'Pengumuman' | 'Akademik' | 'Kegiatan';
export type StaffGroup = 'Pimpinan' | 'Guru' | 'Tenaga Kependidikan';
export type GalleryCategory = 'Kegiatan' | 'Fasilitas' | 'Prestasi' | 'Ekstrakurikuler';
export type PpdbTrack = 'Zonasi' | 'Prestasi' | 'Afirmasi' | 'Perpindahan Tugas';
export type PpdbStatus =
  | 'Menunggu Verifikasi'
  | 'Terverifikasi'
  | 'Diterima'
  | 'Cadangan';

export type SectionId =
  | 'beranda'
  | 'profil'
  | 'berita'
  | 'agenda'
  | 'galeri'
  | 'ppdb'
  | 'kontak';

export interface SchoolSettings {
  name: string;
  tagline: string;
  npsn: string;
  accreditation: string;
  foundedYear: number;
  principalName: string;
  principalTitle: string;
  principalMessage: string;
  vision: string;
  missions: string[];
  history: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  hours: string;
  ppdbYear: string;
  ppdbQuota: number;
  ppdbOpenDate: string;
  ppdbCloseDate: string;
  majors: string[];
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaTarget: SectionId;
  secondaryLabel: string;
  secondaryTarget: SectionId;
  imageUrl: string;
  imageAlt: string;
  caption: string;
}

export interface StaffMember {
  id: string;
  name: string;
  nip: string;
  role: string;
  subject: string;
  group: StaffGroup;
  education: string;
  experienceYears: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  date: string;
  author: string;
  readTimeMinutes: number;
  excerpt: string;
  content: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
}

export interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Akademik' | 'Kesiswaan' | 'PPDB' | 'Rapat';
  organizer: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  category: string;
  capacity: string;
  description: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  schedule: string;
  description: string;
  outcome: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  date: string;
  photographer: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
}

export interface AchievementItem {
  id: string;
  year: number;
  title: string;
  studentName: string;
  level: 'Kabupaten/Kota' | 'Provinsi' | 'Nasional' | 'Internasional';
  rank: string;
  field: string;
}

export interface PpdbApplication {
  id: string;
  registrationCode: string;
  submittedAt: string;
  fullName: string;
  nisn: string;
  birthDate: string;
  gender: 'Laki-laki' | 'Perempuan';
  originSchool: string;
  track: PpdbTrack;
  majorChoice: string;
  parentName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  status: PpdbStatus;
}

export interface ContactMessage {
  id: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  topic: 'Informasi Umum' | 'PPDB' | 'Kunjungan Sekolah' | 'Kerja Sama';
  message: string;
}

export interface SchoolDatabase {
  settings: SchoolSettings;
  slides: HeroSlide[];
  staff: StaffMember[];
  news: NewsArticle[];
  agenda: AgendaItem[];
  facilities: FacilityItem[];
  programs: ProgramItem[];
  gallery: GalleryItem[];
  achievements: AchievementItem[];
  ppdbApplications: PpdbApplication[];
  messages: ContactMessage[];
}

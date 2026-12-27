import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type {
  FacilityItem,
  ProgramItem,
  SchoolSettings,
  StaffGroup,
  StaffMember,
} from '../types/school';
import { filterStaff } from '../utils/schoolLogic';
import { SmartImage } from './SmartImage';

interface ProfileSectionProps {
  settings: SchoolSettings;
  facilities: FacilityItem[];
  programs: ProgramItem[];
  staff: StaffMember[];
}

type ProfileTab = 'visi' | 'sejarah' | 'program';
const STAFF_FILTERS: ('Semua' | StaffGroup)[] = [
  'Semua',
  'Pimpinan',
  'Guru',
  'Tenaga Kependidikan',
];

export function ProfileSection({
  settings,
  facilities,
  programs,
  staff,
}: ProfileSectionProps) {
  const [profileTab, setProfileTab] = useState<ProfileTab>('visi');
  const [staffFilter, setStaffFilter] = useState<'Semua' | StaffGroup>('Semua');
  const [staffQuery, setStaffQuery] = useState('');

  const filteredStaff = useMemo(
    () => filterStaff(staff, staffFilter, staffQuery),
    [staff, staffFilter, staffQuery]
  );

  return (
    <section
      id="profil"
      aria-labelledby="heading-profil"
      className="py-16 sm:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Sambutan & Identitas Sekolah */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F1F6FC] rounded-xl p-6 sm:p-8 border border-slate-200/80">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-2">
                Sambutan Kepala Sekolah
              </p>
              <h2
                id="heading-profil"
                className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight text-balance"
              >
                {settings.name}
              </h2>
              <p className="mt-2 text-sm font-medium text-slate-600">
                {settings.tagline}
              </p>
              <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-700">
                “{settings.principalMessage}”
              </blockquote>
            </div>
            <div className="mt-6 pt-5 border-t border-slate-200">
              <p className="font-semibold text-[#0A2E6E] text-sm">
                {settings.principalName}
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                {settings.principalTitle} · NPSN {settings.npsn} · Berdiri {settings.foundedYear}
              </p>
            </div>
          </div>

          {/* Tabbed Visi/Misi, Sejarah, Program Unggulan */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              role="tablist"
              aria-label="Informasi profil sekolah"
              className="flex flex-wrap sm:inline-flex self-start items-center gap-1 p-1 bg-[#F1F6FC] rounded-lg mb-6 max-w-full"
            >
              {(
                [
                  { id: 'visi', label: 'Visi & Misi' },
                  { id: 'sejarah', label: 'Sejarah' },
                  { id: 'program', label: 'Program Keahlian' },
                ] as { id: ProfileTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={profileTab === tab.id}
                  onClick={() => setProfileTab(tab.id)}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1557B0] ${
                    profileTab === tab.id
                      ? 'bg-white text-[#0A2E6E] shadow-xs'
                      : 'text-slate-600 hover:text-[#0A2E6E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {profileTab === 'visi' && (
              <div className="space-y-6" role="tabpanel">
                <div>
                  <h3 className="text-lg font-bold text-[#0A2E6E]">Visi Sekolah</h3>
                  <p className="mt-2 text-base text-slate-700 leading-relaxed max-w-[68ch]">
                    {settings.vision}
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-6">
                  <h3 className="text-lg font-bold text-[#0A2E6E] mb-4">Misi Utama</h3>
                  <ol className="space-y-3.5">
                    {settings.missions.map((mission, idx) => (
                      <li
                        key={mission}
                        className="flex items-start gap-4 text-[15px] text-slate-700 leading-relaxed"
                      >
                        <span className="font-mono text-xs font-semibold text-[#1557B0] tabular-nums pt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            {profileTab === 'sejarah' && (
              <div className="space-y-6" role="tabpanel">
                <div>
                  <h3 className="text-lg font-bold text-[#0A2E6E]">
                    Perjalanan Sejak Tahun {settings.foundedYear}
                  </h3>
                  <p className="mt-3 text-[15px] text-slate-700 leading-relaxed max-w-[68ch]">
                    {settings.history}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#1557B0] tabular-nums">
                      {settings.foundedYear}
                    </p>
                    <p className="font-semibold text-[#0A2E6E] mt-1">Pendirian Sekolah</p>
                    <p className="text-sm text-slate-600 mt-1">
                      Menghadirkan akses pendidikan vokasi bermutu bagi generasi muda daerah.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#1557B0] tabular-nums">
                      Akreditasi {settings.accreditation.split(' ')[0]}
                    </p>
                    <p className="font-semibold text-[#0A2E6E] mt-1">Mutu Terjaga</p>
                    <p className="text-sm text-slate-600 mt-1">
                      Terakreditasi {settings.accreditation} dengan penguatan praktik kejuruan & PKL.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#1557B0] tabular-nums">
                      2026
                    </p>
                    <p className="font-semibold text-[#0A2E6E] mt-1">Portal Mandiri Gratis</p>
                    <p className="text-sm text-slate-600 mt-1">
                      Seluruh informasi, jurusan, dan PPDB dapat diedit langsung di Menu Pengaturan.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {profileTab === 'program' && (
              <div className="divide-y divide-slate-200 border-y border-slate-200" role="tabpanel">
                {programs.map((program) => (
                  <div key={program.id} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3">
                    <div className="sm:col-span-5">
                      <p className="text-xs text-[#1557B0] font-semibold font-mono tabular-nums">
                        {program.number}. Program
                      </p>
                      <h3 className="text-base font-bold text-[#0A2E6E] mt-1">
                        {program.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">{program.schedule}</p>
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {program.description}
                      </p>
                      <p className="text-xs font-medium text-[#0A2E6E] mt-2">
                        Capaian: {program.outcome}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Fasilitas Sekolah */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Sarana & Prasarana
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight">
                Fasilitas Belajar Modern
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Dirancang nyaman, terang, dan mendukung pembelajaran praktik maupun pengembangan bakat siswa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility) => (
              <article
                key={facility.id}
                className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F1F6FC]">
                  <SmartImage
                    src={facility.imageUrl || ''}
                    alt={facility.imageAlt || facility.name}
                    fallbackTitle={facility.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500">
                    {facility.category} · {facility.capacity}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-[#0A2E6E] leading-snug">
                    {facility.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {facility.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Direktori GTK (Guru & Tenaga Kependidikan) */}
        <div id="gtk">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Pendidik & Tenaga Kependidikan
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight">
                Direktori GTK
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div
                className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#F1F6FC] rounded-lg max-w-full"
                role="tablist"
                aria-label="Filter kelompok GTK"
              >
                {STAFF_FILTERS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={staffFilter === group}
                    onClick={() => setStaffFilter(group)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      staffFilter === group
                        ? 'bg-white text-[#0A2E6E] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A2E6E]'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
              <label className="relative block">
                <span className="sr-only">Cari nama guru atau mata pelajaran</span>
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={staffQuery}
                  onChange={(e) => setStaffQuery(e.target.value)}
                  placeholder="Cari nama / mapel..."
                  className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-[#1557B0] focus:outline-2 focus:outline-[#1557B0]/20 bg-white"
                />
              </label>
            </div>
          </div>

          {filteredStaff.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F1F6FC]/60 p-10 text-center">
              <p className="text-sm font-medium text-slate-700">
                Tidak ada data GTK yang sesuai dengan pencarian “{staffQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStaffFilter('Semua');
                  setStaffQuery('');
                }}
                className="mt-3 text-sm font-semibold text-[#1557B0] hover:underline"
              >
                Tampilkan semua GTK
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F1F6FC] border-b border-slate-200 text-xs font-semibold text-[#0A2E6E]">
                    <th className="py-3.5 px-5">Nama Lengkap</th>
                    <th className="py-3.5 px-5">Jabatan / Peran</th>
                    <th className="py-3.5 px-5">Bidang / Mapel</th>
                    <th className="py-3.5 px-5 hidden md:table-cell">Pendidikan</th>
                    <th className="py-3.5 px-5 hidden sm:table-cell text-right">Pengalaman</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 bg-white text-sm">
                  {filteredStaff.map((member) => (
                    <tr key={member.id} className="hover:bg-[#F1F6FC]/40 transition-colors">
                      <td className="py-3.5 px-5">
                        <p className="font-semibold text-[#0A2E6E]">{member.name}</p>
                        <p className="text-xs text-slate-500 font-mono tabular-nums mt-0.5">
                          NIP {member.nip}
                        </p>
                      </td>
                      <td className="py-3.5 px-5 text-slate-700">{member.role}</td>
                      <td className="py-3.5 px-5 text-slate-600">{member.subject}</td>
                      <td className="py-3.5 px-5 text-slate-600 hidden md:table-cell">
                        {member.education}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600 hidden sm:table-cell text-right font-mono tabular-nums">
                        {member.experienceYears} thn
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

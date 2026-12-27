import { useState, type FormEvent } from 'react';
import { CheckCircle2, Printer, Search } from 'lucide-react';
import type {
  PpdbApplication,
  PpdbStatus,
  PpdbTrack,
  SchoolSettings,
} from '../types/school';
import {
  findPpdbApplication,
  formatDateId,
  generateRegistrationCode,
  validatePpdbForm,
  type PpdbFormInput,
} from '../utils/schoolLogic';

interface PpdbSectionProps {
  settings: SchoolSettings;
  applications: PpdbApplication[];
  onSubmitApplication: (app: PpdbApplication) => void;
}

const EMPTY_FORM: PpdbFormInput = {
  fullName: '',
  nisn: '',
  birthDate: '',
  gender: '',
  originSchool: '',
  track: '',
  majorChoice: '',
  parentName: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
};

const TRACKS: PpdbTrack[] = [
  'Zonasi',
  'Prestasi',
  'Afirmasi',
  'Perpindahan Tugas',
];

function statusColorClass(status: PpdbStatus): string {
  switch (status) {
    case 'Diterima':
      return 'text-emerald-800';
    case 'Terverifikasi':
      return 'text-[#1557B0]';
    case 'Cadangan':
      return 'text-amber-800';
    default:
      return 'text-slate-700';
  }
}

export function PpdbSection({
  settings,
  applications,
  onSubmitApplication,
}: PpdbSectionProps) {
  const [mode, setMode] = useState<'daftar' | 'status'>('daftar');
  const [form, setForm] = useState<PpdbFormInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<PpdbApplication | null>(null);

  const [lookupKey, setLookupKey] = useState('');
  const [lookupSearched, setLookupSearched] = useState(false);
  const [lookupResult, setLookupResult] = useState<PpdbApplication | null>(null);

  const updateField = <K extends keyof PpdbFormInput>(
    key: K,
    value: PpdbFormInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validatePpdbForm(form, applications);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    const newApp: PpdbApplication = {
      id: `ppdb-${Date.now()}`,
      registrationCode: generateRegistrationCode(
        settings.ppdbYear,
        applications.length
      ),
      submittedAt: new Date().toISOString().slice(0, 10),
      fullName: form.fullName.trim(),
      nisn: form.nisn.trim(),
      birthDate: form.birthDate,
      gender: form.gender as PpdbApplication['gender'],
      originSchool: form.originSchool.trim(),
      track: form.track as PpdbTrack,
      majorChoice: form.majorChoice as PpdbApplication['majorChoice'],
      parentName: form.parentName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      notes: form.notes.trim(),
      status: 'Menunggu Verifikasi',
    };
    onSubmitApplication(newApp);
    setReceipt(newApp);
    setErrors({});
    setForm(EMPTY_FORM);
  };

  const handleLookup = (e: FormEvent) => {
    e.preventDefault();
    setLookupSearched(true);
    setLookupResult(findPpdbApplication(applications, lookupKey));
  };

  return (
    <section
      id="ppdb"
      aria-labelledby="heading-ppdb"
      className="py-16 sm:py-20 bg-[#F1F6FC] border-y border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left summary panel */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Penerimaan Peserta Didik Baru
              </p>
              <h2
                id="heading-ppdb"
                className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight text-balance"
              >
                PPDB Online {settings.ppdbYear}
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Seluruh proses pendaftaran peserta didik baru di {settings.name}{' '}
                dilakukan secara daring dan gratis tanpa biaya formulir.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-200/80">
                <div>
                  <p className="text-xs text-slate-500">Kuota Penerimaan</p>
                  <p className="text-xl font-extrabold text-[#0A2E6E] font-mono tabular-nums mt-0.5">
                    {settings.ppdbQuota}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Pendaftar Tercatat</p>
                  <p className="text-xl font-extrabold text-[#1557B0] font-mono tabular-nums mt-0.5">
                    {applications.length}
                  </p>
                </div>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Jadwal Pendaftaran</dt>
                  <dd className="font-medium text-[#0A2E6E] mt-0.5">
                    {formatDateId(settings.ppdbOpenDate)} –{' '}
                    {formatDateId(settings.ppdbCloseDate)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Jalur Tersedia</dt>
                  <dd className="text-slate-700 mt-0.5">
                    Zonasi (50%) · Prestasi (30%) · Afirmasi (15%) · Perpindahan Tugas (5%)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Contoh Kode Cek Status</dt>
                  <dd className="font-mono text-xs text-slate-600 mt-0.5">
                    {applications[0]?.registrationCode ?? 'PPDB-2026-0001'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right interactive form / status lookup */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 print-only-card">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 no-print">
                <div
                  role="tablist"
                  aria-label="Mode layanan PPDB"
                  className="flex flex-wrap sm:inline-flex items-center gap-1 p-1 bg-[#F1F6FC] rounded-lg"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'daftar'}
                    onClick={() => {
                      setMode('daftar');
                      setLookupSearched(false);
                    }}
                    className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      mode === 'daftar'
                        ? 'bg-white text-[#0A2E6E] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A2E6E]'
                    }`}
                  >
                    Formulir Pendaftaran
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'status'}
                    onClick={() => setMode('status')}
                    className={`flex-1 sm:flex-initial px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      mode === 'status'
                        ? 'bg-white text-[#0A2E6E] shadow-xs'
                        : 'text-slate-600 hover:text-[#0A2E6E]'
                    }`}
                  >
                    Cek Status Pendaftaran
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  Biaya pendaftaran: Gratis
                </p>
              </div>

              {mode === 'daftar' && receipt ? (
                <div className="pt-6 space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xl font-bold text-[#0A2E6E]">
                        Pendaftaran Berhasil Disimpan
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Simpan atau cetak kode pendaftaran di bawah ini untuk memantau status seleksi dan verifikasi berkas.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F1F6FC] border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-slate-500">Kode Pendaftaran</p>
                      <p className="text-lg font-bold font-mono text-[#0A2E6E] tabular-nums mt-0.5">
                        {receipt.registrationCode}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Status Saat Ini</p>
                      <p className={`font-semibold mt-0.5 ${statusColorClass(receipt.status)}`}>
                        {receipt.status}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Nama Lengkap</p>
                      <p className="font-semibold text-slate-900 mt-0.5">{receipt.fullName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">NISN</p>
                      <p className="font-mono tabular-nums text-slate-900 mt-0.5">{receipt.nisn}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Asal Sekolah</p>
                      <p className="text-slate-800 mt-0.5">{receipt.originSchool}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Jalur & Peminatan</p>
                      <p className="text-slate-800 mt-0.5">
                        {receipt.track} · {receipt.majorChoice}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Tanggal Daftar</p>
                      <p className="text-slate-800 mt-0.5">{formatDateId(receipt.submittedAt)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Kontak Orang Tua</p>
                      <p className="text-slate-800 mt-0.5">
                        {receipt.parentName} ({receipt.phone})
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 no-print">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold transition-colors"
                    >
                      <Printer className="w-4 h-4" />
                      Cetak Bukti Pendaftaran
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupKey(receipt.registrationCode);
                        setLookupResult(receipt);
                        setLookupSearched(true);
                        setMode('status');
                      }}
                      className="px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
                    >
                      Cek Status Sekarang
                    </button>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="px-4 py-2.5 text-sm font-semibold text-[#1557B0] hover:underline"
                    >
                      Daftarkan Siswa Lain
                    </button>
                  </div>
                </div>
              ) : mode === 'daftar' ? (
                <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Nama Lengkap Calon Siswa" htmlFor="ppdb-name" error={errors.fullName}>
                      <input
                        id="ppdb-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Sesuai akta / ijazah SMP"
                        className={inputClass(errors.fullName)}
                      />
                    </Field>
                    <Field label="NISN (10 angka)" htmlFor="ppdb-nisn" error={errors.nisn}>
                      <input
                        id="ppdb-nisn"
                        type="text"
                        inputMode="numeric"
                        maxLength={10}
                        value={form.nisn}
                        onChange={(e) =>
                          updateField('nisn', e.target.value.replace(/\D/g, ''))
                        }
                        placeholder="Contoh: 0099887766"
                        className={`${inputClass(errors.nisn)} font-mono tabular-nums`}
                      />
                    </Field>
                    <Field label="Tanggal Lahir" htmlFor="ppdb-birth" error={errors.birthDate}>
                      <input
                        id="ppdb-birth"
                        type="date"
                        value={form.birthDate}
                        onChange={(e) => updateField('birthDate', e.target.value)}
                        className={inputClass(errors.birthDate)}
                      />
                    </Field>
                    <Field label="Jenis Kelamin" htmlFor="ppdb-gender" error={errors.gender}>
                      <select
                        id="ppdb-gender"
                        value={form.gender}
                        onChange={(e) =>
                          updateField(
                            'gender',
                            e.target.value as PpdbFormInput['gender']
                          )
                        }
                        className={inputClass(errors.gender)}
                      >
                        <option value="">Pilih jenis kelamin</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    </Field>
                    <Field label="Asal Sekolah (SMP/MTs)" htmlFor="ppdb-school" error={errors.originSchool}>
                      <input
                        id="ppdb-school"
                        type="text"
                        value={form.originSchool}
                        onChange={(e) => updateField('originSchool', e.target.value)}
                        placeholder="Contoh: SMPN 1 Nusantara"
                        className={inputClass(errors.originSchool)}
                      />
                    </Field>
                    <Field label="Jalur Pendaftaran" htmlFor="ppdb-track" error={errors.track}>
                      <select
                        id="ppdb-track"
                        value={form.track}
                        onChange={(e) =>
                          updateField(
                            'track',
                            e.target.value as PpdbFormInput['track']
                          )
                        }
                        className={inputClass(errors.track)}
                      >
                        <option value="">Pilih jalur pendaftaran</option>
                        {TRACKS.map((track) => (
                          <option key={track} value={track}>
                            {track}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Pilihan Program Keahlian" htmlFor="ppdb-major" error={errors.majorChoice}>
                      <select
                        id="ppdb-major"
                        value={form.majorChoice}
                        onChange={(e) =>
                          updateField('majorChoice', e.target.value)
                        }
                        className={inputClass(errors.majorChoice)}
                      >
                        <option value="">Pilih program keahlian</option>
                        {settings.majors.map((major) => (
                          <option key={major} value={major}>
                            {major}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Nama Orang Tua / Wali" htmlFor="ppdb-parent" error={errors.parentName}>
                      <input
                        id="ppdb-parent"
                        type="text"
                        value={form.parentName}
                        onChange={(e) => updateField('parentName', e.target.value)}
                        placeholder="Nama lengkap orang tua/wali"
                        className={inputClass(errors.parentName)}
                      />
                    </Field>
                    <Field label="No. HP / WhatsApp" htmlFor="ppdb-phone" error={errors.phone}>
                      <input
                        id="ppdb-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="081234567890"
                        className={inputClass(errors.phone)}
                      />
                    </Field>
                    <Field label="Email Aktif" htmlFor="ppdb-email" error={errors.email}>
                      <input
                        id="ppdb-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="nama@email.com"
                        className={inputClass(errors.email)}
                      />
                    </Field>
                  </div>

                  <Field label="Alamat Domisili Lengkap" htmlFor="ppdb-address" error={errors.address}>
                    <textarea
                      id="ppdb-address"
                      rows={2}
                      value={form.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder="Jalan, RT/RW, kelurahan, kecamatan"
                      className={inputClass(errors.address)}
                    />
                  </Field>

                  <Field label="Catatan Prestasi / Keterangan (Opsional)" htmlFor="ppdb-notes">
                    <textarea
                      id="ppdb-notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Tuliskan kejuaraan atau keterangan tambahan jika ada"
                      className={inputClass()}
                    />
                  </Field>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Data tersimpan lokal di browser ini untuk simulasi & pengelolaan gratis tanpa biaya server.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1557B0]"
                    >
                      Kirim Pendaftaran
                    </button>
                  </div>
                </form>
              ) : (
                <div className="pt-6 space-y-6">
                  <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
                    <label className="relative flex-1">
                      <span className="sr-only">Kode Pendaftaran atau NISN</span>
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={lookupKey}
                        onChange={(e) => setLookupKey(e.target.value)}
                        placeholder="Masukkan Kode Daftar (mis. PPDB-2026-0001) atau NISN"
                        className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#1557B0] focus:outline-2 focus:outline-[#1557B0]/20"
                      />
                    </label>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Cek Status
                    </button>
                  </form>

                  {lookupSearched && !lookupResult && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                      Data pendaftaran dengan kode atau NISN “{lookupKey}” tidak ditemukan. Periksa kembali penulisan kode atau lakukan pendaftaran baru.
                    </div>
                  )}

                  {lookupResult && (
                    <div className="rounded-xl bg-[#F1F6FC] border border-slate-200 p-5 sm:p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                        <div>
                          <p className="text-xs text-slate-500">Kode Pendaftaran</p>
                          <p className="text-lg font-bold font-mono text-[#0A2E6E] tabular-nums">
                            {lookupResult.registrationCode}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          <p className="text-xs text-slate-500">Status Seleksi</p>
                          <p className={`text-sm font-bold ${statusColorClass(lookupResult.status)}`}>
                            {lookupResult.status}
                          </p>
                        </div>
                      </div>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="text-xs text-slate-500">Nama Calon Siswa</dt>
                          <dd className="font-semibold text-slate-900 mt-0.5">{lookupResult.fullName}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">NISN</dt>
                          <dd className="font-mono tabular-nums text-slate-900 mt-0.5">{lookupResult.nisn}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Asal Sekolah</dt>
                          <dd className="text-slate-800 mt-0.5">{lookupResult.originSchool}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Jalur & Peminatan</dt>
                          <dd className="text-slate-800 mt-0.5">
                            {lookupResult.track} · {lookupResult.majorChoice}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Tanggal Pendaftaran</dt>
                          <dd className="text-slate-800 mt-0.5">{formatDateId(lookupResult.submittedAt)}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Orang Tua / Wali</dt>
                          <dd className="text-slate-800 mt-0.5">{lookupResult.parentName}</dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function inputClass(error?: string): string {
  return `w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white transition-colors focus:outline-2 focus:outline-[#1557B0]/20 ${
    error
      ? 'border-red-500 focus:border-red-600'
      : 'border-slate-300 focus:border-[#1557B0]'
  }`;
}

interface FieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, htmlFor, error, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="block text-xs font-semibold text-slate-700 mb-1.5"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

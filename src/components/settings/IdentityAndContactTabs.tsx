import { useEffect, useState, type FormEvent } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { SchoolSettings } from '../../types/school';

interface SettingsTabProps {
  settings: SchoolSettings;
  onSaveSettings: (next: SchoolSettings, message: string) => void;
  onFlash: (msg: string) => void;
}

export function IdentityTab({ settings, onSaveSettings, onFlash }: SettingsTabProps) {
  const [name, setName] = useState(settings.name);
  const [tagline, setTagline] = useState(settings.tagline);
  const [npsn, setNpsn] = useState(settings.npsn);
  const [accreditation, setAccreditation] = useState(settings.accreditation);
  const [foundedYear, setFoundedYear] = useState(String(settings.foundedYear));
  const [principalName, setPrincipalName] = useState(settings.principalName);
  const [principalTitle, setPrincipalTitle] = useState(settings.principalTitle);
  const [principalMessage, setPrincipalMessage] = useState(settings.principalMessage);
  const [vision, setVision] = useState(settings.vision);
  const [missions, setMissions] = useState<string[]>(settings.missions);
  const [history, setHistory] = useState(settings.history);
  const [newMission, setNewMission] = useState('');

  useEffect(() => {
    setName(settings.name);
    setTagline(settings.tagline);
    setNpsn(settings.npsn);
    setAccreditation(settings.accreditation);
    setFoundedYear(String(settings.foundedYear));
    setPrincipalName(settings.principalName);
    setPrincipalTitle(settings.principalTitle);
    setPrincipalMessage(settings.principalMessage);
    setVision(settings.vision);
    setMissions(settings.missions);
    setHistory(settings.history);
  }, [settings]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 3) {
      onFlash('Nama sekolah minimal 3 karakter.');
      return;
    }
    const cleanMissions = missions.map((m) => m.trim()).filter(Boolean);
    const parsedYear = Number(foundedYear);
    onSaveSettings(
      {
        ...settings,
        name: name.trim(),
        tagline: tagline.trim() || settings.tagline,
        npsn: npsn.trim() || settings.npsn,
        accreditation: accreditation.trim() || settings.accreditation,
        foundedYear:
          Number.isFinite(parsedYear) && parsedYear >= 1900 && parsedYear <= 2100
            ? parsedYear
            : settings.foundedYear,
        principalName: principalName.trim() || settings.principalName,
        principalTitle: principalTitle.trim() || settings.principalTitle,
        principalMessage: principalMessage.trim() || settings.principalMessage,
        vision: vision.trim() || settings.vision,
        missions: cleanMissions.length > 0 ? cleanMissions : settings.missions,
        history: history.trim() || settings.history,
      },
      'Identitas & profil sekolah berhasil disimpan.'
    );
  };

  const handleAddMission = () => {
    const trimmed = newMission.trim();
    if (!trimmed) return;
    setMissions((prev) => [...prev, trimmed]);
    setNewMission('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div>
        <h3 className="text-base font-bold text-[#0A2E6E]">Identitas Utama Sekolah</h3>
        <p className="text-xs text-slate-600 mt-0.5">
          Perubahan langsung tampil pada header, halaman utama, profil, dan footer.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="id-name" className="block text-xs font-semibold text-slate-700 mb-1">
            Nama Sekolah
          </label>
          <input
            id="id-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="id-tagline" className="block text-xs font-semibold text-slate-700 mb-1">
            Slogan / Motto Sekolah
          </label>
          <input
            id="id-tagline"
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>
        <div>
          <label htmlFor="id-npsn" className="block text-xs font-semibold text-slate-700 mb-1">
            NPSN
          </label>
          <input
            id="id-npsn"
            type="text"
            value={npsn}
            onChange={(e) => setNpsn(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="id-acc" className="block text-xs font-semibold text-slate-700 mb-1">
              Akreditasi
            </label>
            <input
              id="id-acc"
              type="text"
              value={accreditation}
              onChange={(e) => setAccreditation(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="id-year" className="block text-xs font-semibold text-slate-700 mb-1">
              Tahun Berdiri
            </label>
            <input
              id="id-year"
              type="number"
              min={1900}
              max={2100}
              value={foundedYear}
              onChange={(e) => setFoundedYear(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-[#0A2E6E]">Sambutan Kepala Sekolah</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="id-pname" className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Kepala Sekolah
            </label>
            <input
              id="id-pname"
              type="text"
              value={principalName}
              onChange={(e) => setPrincipalName(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="id-ptitle" className="block text-xs font-semibold text-slate-700 mb-1">
              Jabatan
            </label>
            <input
              id="id-ptitle"
              type="text"
              value={principalTitle}
              onChange={(e) => setPrincipalTitle(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>
        <div>
          <label htmlFor="id-pmsg" className="block text-xs font-semibold text-slate-700 mb-1">
            Isi Sambutan
          </label>
          <textarea
            id="id-pmsg"
            rows={4}
            value={principalMessage}
            onChange={(e) => setPrincipalMessage(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-[#0A2E6E]">Visi, Misi & Sejarah</h3>
        <div>
          <label htmlFor="id-vision" className="block text-xs font-semibold text-slate-700 mb-1">
            Visi Sekolah
          </label>
          <textarea
            id="id-vision"
            rows={3}
            value={vision}
            onChange={(e) => setVision(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-700">Daftar Misi Sekolah</p>
          {missions.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <input
                type="text"
                aria-label={`Misi ke-${idx + 1}`}
                value={item}
                onChange={(e) =>
                  setMissions((prev) =>
                    prev.map((m, i) => (i === idx ? e.target.value : m))
                  )
                }
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
              <button
                type="button"
                aria-label={`Hapus misi ke-${idx + 1}`}
                disabled={missions.length <= 1}
                onClick={() => setMissions((prev) => prev.filter((_, i) => i !== idx))}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md disabled:opacity-40"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={newMission}
              onChange={(e) => setNewMission(e.target.value)}
              placeholder="Tambah poin misi baru..."
              aria-label="Tambah poin misi baru"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddMission();
                }
              }}
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <button
              type="button"
              onClick={handleAddMission}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1557B0] text-[#1557B0] hover:bg-[#F1F6FC] text-xs font-semibold shrink-0"
            >
              <Plus className="w-4 h-4" />
              Tambah
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="id-history" className="block text-xs font-semibold text-slate-700 mb-1">
            Sejarah Singkat Sekolah
          </label>
          <textarea
            id="id-history"
            rows={4}
            value={history}
            onChange={(e) => setHistory(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold"
        >
          Simpan Identitas & Profil
        </button>
      </div>
    </form>
  );
}

export function ContactPpdbTab({ settings, onSaveSettings, onFlash }: SettingsTabProps) {
  const [address, setAddress] = useState(settings.address);
  const [phone, setPhone] = useState(settings.phone);
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp);
  const [email, setEmail] = useState(settings.email);
  const [hours, setHours] = useState(settings.hours);
  const [ppdbYear, setPpdbYear] = useState(settings.ppdbYear);
  const [ppdbQuota, setPpdbQuota] = useState(String(settings.ppdbQuota));
  const [ppdbOpenDate, setPpdbOpenDate] = useState(settings.ppdbOpenDate);
  const [ppdbCloseDate, setPpdbCloseDate] = useState(settings.ppdbCloseDate);
  const [majors, setMajors] = useState<string[]>(settings.majors);
  const [newMajor, setNewMajor] = useState('');

  useEffect(() => {
    setAddress(settings.address);
    setPhone(settings.phone);
    setWhatsapp(settings.whatsapp);
    setEmail(settings.email);
    setHours(settings.hours);
    setPpdbYear(settings.ppdbYear);
    setPpdbQuota(String(settings.ppdbQuota));
    setPpdbOpenDate(settings.ppdbOpenDate);
    setPpdbCloseDate(settings.ppdbCloseDate);
    setMajors(settings.majors);
  }, [settings]);

  const handleAddMajor = () => {
    const trimmed = newMajor.trim();
    if (!trimmed) return;
    if (majors.some((m) => m.toLowerCase() === trimmed.toLowerCase())) {
      onFlash('Program keahlian tersebut sudah ada dalam daftar.');
      return;
    }
    setMajors((prev) => [...prev, trimmed]);
    setNewMajor('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanMajors = majors.map((m) => m.trim()).filter(Boolean);
    if (cleanMajors.length === 0) {
      onFlash('Minimal harus ada 1 program keahlian untuk pilihan PPDB.');
      return;
    }
    const parsedQuota = Number(ppdbQuota);
    onSaveSettings(
      {
        ...settings,
        address: address.trim() || settings.address,
        phone: phone.trim() || settings.phone,
        whatsapp: whatsapp.trim() || settings.whatsapp,
        email: email.trim() || settings.email,
        hours: hours.trim() || settings.hours,
        ppdbYear: ppdbYear.trim() || settings.ppdbYear,
        ppdbQuota:
          Number.isFinite(parsedQuota) && parsedQuota > 0
            ? Math.round(parsedQuota)
            : settings.ppdbQuota,
        ppdbOpenDate: ppdbOpenDate || settings.ppdbOpenDate,
        ppdbCloseDate: ppdbCloseDate || settings.ppdbCloseDate,
        majors: cleanMajors,
      },
      'Pengaturan kontak & PPDB berhasil disimpan.'
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-bold text-[#0A2E6E]">Kontak & Alamat Resmi</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Ditampilkan pada bagian Kontak, informasi PPDB, dan Footer.
          </p>
        </div>

        <div>
          <label htmlFor="cp-address" className="block text-xs font-semibold text-slate-700 mb-1">
            Alamat Lengkap Sekolah
          </label>
          <textarea
            id="cp-address"
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cp-phone" className="block text-xs font-semibold text-slate-700 mb-1">
              Telepon Kantor
            </label>
            <input
              id="cp-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="cp-wa" className="block text-xs font-semibold text-slate-700 mb-1">
              WhatsApp Layanan
            </label>
            <input
              id="cp-wa"
              type="text"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="cp-email" className="block text-xs font-semibold text-slate-700 mb-1">
              Email Resmi
            </label>
            <input
              id="cp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="cp-hours" className="block text-xs font-semibold text-slate-700 mb-1">
              Jam Layanan
            </label>
            <input
              id="cp-hours"
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-[#0A2E6E]">Pengaturan PPDB & Pilihan Jurusan</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label htmlFor="cp-year" className="block text-xs font-semibold text-slate-700 mb-1">
              Tahun Ajaran
            </label>
            <input
              id="cp-year"
              type="text"
              value={ppdbYear}
              onChange={(e) => setPpdbYear(e.target.value)}
              placeholder="2026/2027"
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
            />
          </div>
          <div>
            <label htmlFor="cp-quota" className="block text-xs font-semibold text-slate-700 mb-1">
              Daya Tampung
            </label>
            <input
              id="cp-quota"
              type="number"
              min={1}
              value={ppdbQuota}
              onChange={(e) => setPpdbQuota(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-mono"
            />
          </div>
          <div>
            <label htmlFor="cp-open" className="block text-xs font-semibold text-slate-700 mb-1">
              Tanggal Buka
            </label>
            <input
              id="cp-open"
              type="date"
              value={ppdbOpenDate}
              onChange={(e) => setPpdbOpenDate(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
          <div>
            <label htmlFor="cp-close" className="block text-xs font-semibold text-slate-700 mb-1">
              Tanggal Tutup
            </label>
            <input
              id="cp-close"
              type="date"
              value={ppdbCloseDate}
              onChange={(e) => setPpdbCloseDate(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <p className="text-xs font-semibold text-slate-700">
            Pilihan Program Keahlian pada Formulir PPDB
          </p>
          {majors.map((major, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                aria-label={`Program keahlian ke-${idx + 1}`}
                value={major}
                onChange={(e) =>
                  setMajors((prev) =>
                    prev.map((m, i) => (i === idx ? e.target.value : m))
                  )
                }
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              />
              <button
                type="button"
                aria-label={`Hapus jurusan ${major}`}
                disabled={majors.length <= 1}
                onClick={() => setMajors((prev) => prev.filter((_, i) => i !== idx))}
                className="p-2 text-red-600 hover:bg-red-50 rounded-md disabled:opacity-40"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <input
              type="text"
              value={newMajor}
              onChange={(e) => setNewMajor(e.target.value)}
              placeholder="Tambah program keahlian baru (mis. Teknik Sepeda Motor)"
              aria-label="Tambah program keahlian baru"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddMajor();
                }
              }}
              className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            />
            <button
              type="button"
              onClick={handleAddMajor}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#1557B0] text-[#1557B0] hover:bg-[#F1F6FC] text-xs font-semibold shrink-0"
            >
              <Plus className="w-4 h-4" />
              Tambah
            </button>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold"
        >
          Simpan Kontak & PPDB
        </button>
      </div>
    </form>
  );
}

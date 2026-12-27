import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  buildPpdbCsv,
  filterGallery,
  filterNews,
  filterStaff,
  findPpdbApplication,
  formatDateId,
  generateRegistrationCode,
  loadDatabaseFromStorage,
  parseBackupJson,
  saveDatabaseToStorage,
  searchSchoolContent,
  validateContactForm,
  validatePpdbForm,
} from './schoolLogic';
import { SEED_DATABASE } from '../data/seedData';

test('validatePpdbForm rejects empty or invalid inputs and detects duplicate NISN', () => {
  const empty = validatePpdbForm({
    fullName: '',
    nisn: '123',
    birthDate: '',
    gender: '',
    originSchool: '',
    track: '',
    majorChoice: '',
    parentName: '',
    phone: '0812',
    email: 'invalid-email',
    address: 'Jl',
    notes: '',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.fullName);
  assert.ok(empty.errors.nisn);
  assert.ok(empty.errors.birthDate);
  assert.ok(empty.errors.phone);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.address);

  const duplicate = validatePpdbForm(
    {
      fullName: 'Raka Pratama',
      nisn: SEED_DATABASE.ppdbApplications[0].nisn,
      birthDate: '2011-05-10',
      gender: 'Laki-laki',
      originSchool: 'SMPN 1 Lembor Selatan',
      track: 'Prestasi',
      majorChoice: 'Teknik Komputer & Jaringan',
      parentName: 'Budi Santoso',
      phone: '081234567890',
      email: 'raka@example.com',
      address: 'Lembor Selatan, Manggarai Barat',
      notes: '',
    },
    SEED_DATABASE.ppdbApplications
  );
  assert.equal(duplicate.valid, false);
  assert.match(duplicate.errors.nisn, /sudah terdaftar/i);
});

test('validatePpdbForm accepts complete valid SMK application with custom major', () => {
  const result = validatePpdbForm({
    fullName: 'Siti Aisyah Putri',
    nisn: '0099887766',
    birthDate: '2011-03-14',
    gender: 'Perempuan',
    originSchool: 'SMPN 2 Lembor Selatan',
    track: 'Zonasi',
    majorChoice: 'Perhotelan & Pariwisata',
    parentName: 'Ahmad Hidayat',
    phone: '0812-9988-7766',
    email: 'aisyah.putri@example.id',
    address: 'Desa Watu Tiri, Kec. Lembor Selatan',
    notes: 'Berminat di bidang pariwisata.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm validates email and message length', () => {
  const bad = validateContactForm({
    name: 'A',
    email: 'salah',
    phone: 'abc',
    topic: 'PPDB',
    message: 'Halo',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.message);

  const ok = validateContactForm({
    name: 'Dewi Lestari',
    email: 'dewi@example.id',
    phone: '081345678901',
    topic: 'Kunjungan Sekolah',
    message: 'Mohon informasi jadwal kunjungan orang tua calon siswa.',
  });
  assert.equal(ok.valid, true);
});

test('generateRegistrationCode formats padded sequential codes', () => {
  assert.equal(generateRegistrationCode('2026/2027', 0), 'PPDB-2026-0001');
  assert.equal(generateRegistrationCode('2026/2027', 12), 'PPDB-2026-0013');
});

test('filterNews, filterStaff, and filterGallery work accurately', () => {
  const announcements = filterNews(SEED_DATABASE.news, 'Pengumuman', '');
  assert.ok(announcements.length > 0);
  assert.ok(announcements.every((item) => item.category === 'Pengumuman'));

  const leaders = filterStaff(SEED_DATABASE.staff, 'Pimpinan', '');
  assert.ok(leaders.length > 0);
  assert.ok(leaders.every((item) => item.group === 'Pimpinan'));

  const achievements = filterGallery(SEED_DATABASE.gallery, 'Prestasi');
  assert.ok(achievements.length > 0);
  assert.ok(achievements.every((item) => item.category === 'Prestasi'));
});

test('searchSchoolContent returns matching records across modules', () => {
  const hits = searchSchoolContent(SEED_DATABASE, 'olimpiade');
  assert.ok(hits.length > 0);
  assert.ok(hits.some((h) => h.type === 'Berita' || h.type === 'Prestasi'));
});

test('findPpdbApplication finds by registration code or NISN case-insensitively', () => {
  const sample = SEED_DATABASE.ppdbApplications[0];
  assert.equal(
    findPpdbApplication(SEED_DATABASE.ppdbApplications, sample.registrationCode.toLowerCase())?.id,
    sample.id
  );
  assert.equal(findPpdbApplication(SEED_DATABASE.ppdbApplications, sample.nisn)?.id, sample.id);
  assert.equal(findPpdbApplication(SEED_DATABASE.ppdbApplications, 'TIDAK-ADA'), null);
});

test('formatDateId formats ISO date in Indonesian', () => {
  assert.equal(formatDateId('2026-05-14'), '14 Mei 2026');
  assert.equal(formatDateId('2026-12-01'), '1 Desember 2026');
});

test('buildPpdbCsv escapes commas and quotes properly', () => {
  const csv = buildPpdbCsv([
    {
      ...SEED_DATABASE.ppdbApplications[0],
      address: 'Jl. Melati No. 5, RT 02/03 "Barat"',
    },
  ]);
  assert.ok(csv.startsWith('Kode Pendaftaran,Tanggal Daftar'));
  assert.ok(csv.includes('"Jl. Melati No. 5, RT 02/03 ""Barat"""'));
});

test('localStorage save and load round-trips cleanly and falls back safely', () => {
  const store = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
  };
  assert.equal(
    loadDatabaseFromStorage(SEED_DATABASE, mockStorage).settings.name,
    'SMK Negeri 1 Lembor Selatan'
  );
  const modified = {
    ...SEED_DATABASE,
    settings: { ...SEED_DATABASE.settings, name: 'SMKN 1 Lembor Selatan Edit' },
  };
  assert.equal(saveDatabaseToStorage(modified, mockStorage), true);
  assert.equal(
    loadDatabaseFromStorage(SEED_DATABASE, mockStorage).settings.name,
    'SMKN 1 Lembor Selatan Edit'
  );

  store.set(STORAGE_KEY, '{broken-json');
  assert.equal(
    loadDatabaseFromStorage(SEED_DATABASE, mockStorage).settings.name,
    SEED_DATABASE.settings.name
  );
});

test('parseBackupJson validates backups and restores missing fallbacks', () => {
  const badJson = parseBackupJson('{oops', SEED_DATABASE);
  assert.equal(badJson.ok, false);

  const missingFields = parseBackupJson(JSON.stringify({ hello: 'world' }), SEED_DATABASE);
  assert.equal(missingFields.ok, false);

  const custom = {
    ...SEED_DATABASE,
    settings: {
      ...SEED_DATABASE.settings,
      name: 'SMKN 1 Lembor Selatan Backup',
      missions: [],
      majors: [],
    },
  };
  const valid = parseBackupJson(JSON.stringify(custom), SEED_DATABASE);
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.settings.name, 'SMKN 1 Lembor Selatan Backup');
    assert.deepEqual(valid.data.settings.missions, SEED_DATABASE.settings.missions);
    assert.deepEqual(valid.data.settings.majors, SEED_DATABASE.settings.majors);
  }
});

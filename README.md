# Website Resmi SMK Negeri 1 Lembor Selatan

Website profil sekolah modern, ringan, dan **100% gratis** (tanpa database berbayar, tanpa server backend, dan tanpa langganan bulanan).

## Fitur Utama

- **Beranda & Slider Foto** — Menampilkan sorotan sekolah, tombol akses cepat, dan ringkasan data.
- **Profil Sekolah & GTK** — Visi, misi, sejarah, sambutan kepala sekolah, fasilitas, program keahlian, serta daftar guru & tenaga kependidikan.
- **Berita & Agenda** — Pengumuman, artikel kegiatan, pencarian cepat, dan jadwal agenda sekolah.
- **Galeri & Prestasi** — Dokumentasi foto kegiatan dan daftar prestasi siswa.
- **PPDB Online Gratis** — Formulir pendaftaran peserta didik baru dengan kode pendaftaran otomatis dan cek status.
- **Kontak & Pesan Masuk** — Informasi alamat/email resmi serta formulir pesan dari orang tua atau masyarakat.
- **Menu Pengaturan Lengkap** — Edit seluruh teks, foto, jurusan PPDB, berita, agenda, guru, fasilitas, galeri, dan prestasi langsung dari browser.
- **Cadangkan & Pulihkan Data** — Ekspor/impor data dalam format **JSON** dan unduh data pendaftar PPDB dalam format **CSV**.

## Cara Menyimpan & Mengubah Data

Seluruh perubahan dari **Menu Pengaturan** disimpan secara otomatis di penyimpanan browser perangkat Anda (gratis selamanya). Untuk memindahkan data ke komputer atau browser lain:
1. Buka **Menu Pengaturan** → pilih tab **Cadangkan**.
2. Klik **Ekspor Cadangan JSON** untuk menyimpan file cadangan.
3. Di perangkat lain, klik **Impor Cadangan JSON** dan pilih file tersebut.

## Cara Menayangkan Website Secara Gratis (Tanpa Billing / Kartu Kredit)

Setelah proyek ini tersimpan di GitHub, Anda bisa menayangkannya secara gratis di salah satu layanan berikut:

### Pilihan 1: Netlify (Paling Mudah)
1. Buka **netlify.com** lalu masuk menggunakan akun **GitHub**.
2. Pilih **Add new site** → **Import an existing project** → pilih **GitHub**.
3. Pilih repositori website **SMK Negeri 1 Lembor Selatan**.
4. Isi pengaturan:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Klik **Deploy** dan tunggu hingga tautan website aktif.

### Pilihan 2: Vercel
1. Buka **vercel.com** lalu masuk menggunakan akun **GitHub**.
2. Klik **Add New Project** → pilih repositori ini.
3. Pastikan pengaturan build otomatis terdeteksi (**Framework**: Vite, **Build Command**: `npm run build`, **Output Directory**: `dist`).
4. Klik **Deploy**.

### Pilihan 3: Cloudflare Pages
1. Buka **dash.cloudflare.com** → menu **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pilih repositori ini.
3. Isi **Build command**: `npm run build` dan **Build output directory**: `dist`.
4. Klik **Save and Deploy**.

## Menjalankan di Komputer Sendiri (Opsional)

Pastikan **Node.js** sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Untuk membuat file siap tayang (folder `dist`):

```bash
npm run build
```

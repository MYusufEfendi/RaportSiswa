# Project Requirements Document: RaportSiswa

---

## 1. Project Overview

**RaportSiswa** is a multi-tenant, offline-first platform that membantu sekolah-sekolah di Indonesia mengelola proses penilaian harian, capaian kompetensi, dan penerbitan rapor digital secara terpadu. Sistem mendukung berbagai kurikulum (Kurikulum Merdeka, K13, atau kustom), menyediakan portal nilai untuk guru dan siswa, serta mengelola paket langganan Free dan Pro dengan pembeda pada batas kuota penggunaan.

Platform ini diintegrasikan dengan Supabase (PostgreSQL, Auth, Storage) dan dirancang untuk beroperasi secara mulus baik online maupun offline (IndexedDB/SQLite + antrean sinkronisasi). Sistem dilengkapi fitur audit, jejak perubahan, serta mekanisme keamanan berbasis Row Level Security agar setiap peran (guru, siswa, superadmin) hanya dapat mengakses data yang relevan.

---

## 2. In-Scope vs. Out-of-Scope

### In-Scope (Versi 1)
- Multi-tenant management untuk banyak sekolah.
- Autentikasi dan otorisasi berbasis Supabase dengan peran: Superadmin, Admin Sekolah, Guru, Siswa.
- Pengelolaan tahun ajaran, semester, kurikulum (Merdeka/K13/kustom) dan kompetensi.
- Manajemen kelas, mapel, dan penugasan guru ke kelas+mapel (termasuk homeroom opsional).
- Input nilai cepat via grid spreadsheet dengan validasi skala, tagging kompetensi, bobot, lampiran bukti, dan rekomendasi remedial otomatis.
- Pelaporan capaian kompetensi, rekap nilai, analitik tren kelas, deteksi outlier, dan status ketuntasan.
- Penyusunan dan penerbitan rapor (narasi otomatis+manual, tanda tangan digital, export PDF/Excel, share link aman).
- Portal siswa untuk melihat nilai, grafik progres, catatan guru, dan mengunduh rapor online/offline.
- Impor/ekspor data (siswa, kelas, penilaian, rapor) dengan mapping kolom dan laporan error.
- Mode offline-first dengan antrean sinkronisasi, deteksi konflik, dan mekanisme last-writer-wins plus audit trail.
- Manajemen paket Free vs Pro: konfigurasi kuota siswa, kelas, penilaian/bulan, storage, ekspor, share rapor.
- Promosi dan kupon untuk sekolah, serta dashboard pemantauan penggunaan (usage meter).
- Audit log yang mencatat perubahan penting.

### Out-of-Scope (Akan Datang)
- Integrasi pembayaran otomatis (otomasi upgrade paket via payment gateway).
- Integrasi layanan komunikasi eksternal (WhatsApp gateway, SMS broadcast).
- Kustomisasi desain rapor tingkat lanjut (drag-and-drop template builder).
- Machine learning untuk prediksi performa siswa atau rekomendasi personalisasi lanjutan.
- Fitur e-learning lengkap (materi, forum diskusi, penjadwalan kelas daring).

---

## 3. User Flow Tingkat Tinggi

1. **Superadmin/Admin Sekolah** membuat sekolah, mengatur tahun ajaran, kurikulum, dan mengimpor data awal siswa/guru/kelas.
2. **Superadmin** menentukan paket (Free/Pro), kuota, dan promo yang berlaku untuk sekolah tersebut.
3. **Guru** masuk, melihat daftar kelas pada tahun ajaran aktif, memilih mapel, membuat penilaian baru (tanggal, jenis, bobot, kompetensi), lalu mengisi grid nilai. Data tersimpan lokal jika offline dan tersinkron saat online.
4. **Guru** meninjau analitik kelas: rata-rata, median, ketuntasan, outlier, serta rekomendasi remedial otomatis.
5. **Guru/Wali Kelas** menyusun rapor: komposisi nilai akhir per mapel, narasi capaian (otomatis + edit manual), tanda tangan digital, rekap kehadiran, kemudian mem-publish.
6. **Siswa** menerima notifikasi saat nilai atau rapor dipublish, masuk ke portal siswa, meninjau nilai per kompetensi, grafik progres, catatan guru, dan mengunduh rapor dalam bentuk PDF atau akses online melalui link/token aman.
7. **Superadmin** memantau penggunaan kuota, melihat audit log, dan mengelola promo atau batasan jika sekolah mendekati limit.

---

## 4. Core Features per Persona

### Guru
- **Manajemen Kelas & Mapel:** daftar kelas aktif, assignment guru ke kelas/mapel, homeroom opsional.
- **Input Nilai Cepat:** grid spreadsheet (baris siswa, kolom komponen), validasi skala (0–100, rubrik 1–4, custom), tagging kompetensi, lampiran bukti, konversi otomatis ke predikat.
- **Penilaian Kompetensi:** menghubungkan penilaian ke banyak kompetensi, laporan capaian per siswa/mapel/kompetensi, rekomendasi remedial.
- **Rangkuman & Analitik:** rekap nilai, grafik tren kelas, deteksi outlier, ketuntasan belajar.
- **Penerbitan Rapor:** komposisi nilai akhir sesuai bobot, narasi deskriptif, tanda tangan digital, export PDF/Excel, share link aman.
- **Impor/Ekspor:** impor roster, penilaian, skor; ekspor nilai dan rapor dengan mapping kolom dan laporan error.
- **Mode Offline:** input nilai offline, antrean sync, penanda konflik, audit trail.
- **Manajemen Kurikulum:** memilih kurikulum aktif, mengelola kompetensi CP/TP/KD per mapel.
- **Berbagi & Notifikasi:** share rapor via link/token/email (expired otomatis), notifikasi nilai baru atau remedial.

### Siswa
- **Portal Nilai Pribadi:** nilai per mapel/kompetensi, grafik progres, predikat, catatan guru, rekomendasi remedial.
- **Rapor Online & Unduh:** akses rapor publish, unduh PDF, simpan lokal, dukungan offline.
- **Keamanan & Privasi:** akses hanya ke data pribadi, link share dilindungi token dan kadaluarsa.

### Superadmin & Admin Sekolah
- **Plan & Subscription:** kelola paket Free/Pro, atur kuota (siswa, kelas, penilaian/bulan, storage, ekspor/share), monitoring usage.
- **Promosi & Kupon:** buat promo diskon, tetapkan ke sekolah, pantau konversi.
- **Audit & Kepatuhan:** audit log perubahan, laporan penggunaan per sekolah.
- **Setup Sekolah:** pembuatan sekolah, pengaturan timezone/NPSN, impor data awal, kelola grade scale & kurikulum default.

### Fitur Lintas Peran
- **Offline-First & Sinkronisasi:** penyimpanan lokal (IndexedDB/SQLite), antrean sync idempoten, resolusi konflik last-writer-wins dengan konfirmasi pengguna.
- **Keamanan & Akses:** Supabase Auth + Row Level Security; guru akses kelas yang ditugaskan, siswa hanya data sendiri, superadmin bypass.
- **Skala Penilaian & Predikat:** grade scale fleksibel per sekolah, konversi angka ke predikat beserta deskripsi capaian.
- **Pencarian & Filter:** mencari siswa/kelas/mapel/kompetensi/nilai; filter tanggal, jenis penilaian, kompetensi, status (missing/late).
- **Ekspor & Template:** template Excel siap pakai (roster, nilai, rapor), ekspor massal per kelas/semester.
- **Notifikasi:** pemberitahuan nilai baru, rapor publish, remedial, pengingat PTS/UAS.
- **Aksesibilitas & Lokal:** Bahasa Indonesia, siap multi-bahasa, format tanggal Asia/Jakarta, mode terang/gelap, opsi ukuran font.
- **Free vs Pro:** fitur identik, hanya dibatasi kuota (contoh: Free maks 50 siswa, 3 kelas, 100 penilaian/bulan, 200 MB storage, 10 ekspor/bulan, 30 share rapor/bulan). Saat limit tercapai pengguna tidak bisa menambah data baru, namun tetap dapat melihat/mengunduh data lama.

---

## 5. Tech Stack & Tools

- **Frontend:** Next.js (App Router) + React 18, TypeScript, Tailwind CSS (v4) dengan dukungan tema terang/gelap, shadcn/ui untuk komponen UI.
- **State Management:** React Query/TanStack Query untuk data online, IndexedDB/SQLite (via local-first storage library) untuk cache offline.
- **Backend:** Supabase (PostgreSQL + Row Level Security), Drizzle ORM untuk akses data, Supabase Functions (Edge Functions) untuk proses server-side khusus (mis. generate PDF, audit).
- **Auth & Security:** Supabase Auth, RLS policies, tokenized share links, audit logging.
- **File Storage:** Supabase Storage untuk lampiran nilai & tanda tangan digital.
- **Deployment & Ops:** Docker untuk environment lokal, Vercel/Netlify untuk frontend, Supabase hosting untuk backend.
- **Integrasi PDF:** library server-side (mis. @react-pdf/renderer atau pdfkit) yang berjalan di Edge Function/Worker.
- **Analitik & Visualisasi:** Charting library (mis. Recharts atau Chart.js) untuk grafik tren.

---

## 6. Non-Functional Requirements

- **Kinerja:**
  - Operasi grid nilai harus responsif untuk kelas hingga 50 siswa per sesi.
  - Sinkronisasi offline → online selesai < 5 detik untuk 500 catatan nilai.
  - Generasi rapor PDF < 10 detik per siswa.
- **Keamanan:**
  - Semua API dilindungi RLS, akses berbasis peran.
  - Link share rapor memiliki token unik dan masa kadaluarsa.
  - Audit log mencatat perubahan kritis (nilai, rapor, kuota).
  - Penyimpanan file memerlukan izin dan path terisolasi per sekolah.
- **Reliabilitas:**
  - Mekanisme retry untuk sinkronisasi gagal.
  - Backup database otomatis (mengandalkan Supabase schedule) + export manual oleh superadmin.
- **Usability:**
  - UI bilingual-ready (mulai Bahasa Indonesia), adaptif mobile/desktop, dukungan mode terang/gelap.
  - Validasi real-time pada grid nilai, notifikasi jelas saat kuota mencapai limit.
- **Maintainability:**
  - Struktur modul terpisah per domain (kelas, penilaian, rapor, subscription).
  - Dokumentasi API, event offline sync, dan konvensi komponen.

---

## 7. Constraints & Assumptions

- Target utama sekolah menengah di Indonesia dengan konektivitas internet tidak selalu stabil.
- Perangkat pengguna bervariasi (desktop, tablet, smartphone) dengan dukungan PWA untuk mode offline.
- Supabase menjadi sumber tunggal untuk auth, database, dan storage.
- PDF rapor harus mengikuti format standar sekolah (dapat dikustomisasi melalui template pre-defined).
- Konversi nilai ke predikat mengikuti skala yang dapat dikonfigurasi per sekolah.
- Paket Free harus tetap menarik dengan fitur lengkap namun dibatasi kuota.

---

## 8. Risiko & Mitigasi

- **Sinkronisasi Offline Kompleks:** Konflik data antar perangkat bisa terjadi.
  - *Mitigasi:* Gunakan versi timestamp + last-writer-wins, tampilkan peringatan konflik, simpan audit detail.
- **Konversi PDF Berat di Edge:** Beban proses tinggi untuk banyak siswa sekaligus.
  - *Mitigasi:* Batch processing, antrean job (Supabase Functions + cron), caching hasil.
- **Manajemen Kuota Rumit:** Risiko overshoot jika penghitungan kuota tidak konsisten.
  - *Mitigasi:* Simpan usage meter terpusat, jalankan validasi server-side pada setiap operasi penambahan data.
- **Keamanan Share Link:** Link bocor dapat disalahgunakan.
  - *Mitigasi:* Token random panjang, expire otomatis, opsi revoke manual.
- **Kepatuhan Data Pribadi:** Data siswa sensitif.
  - *Mitigasi:* Terapkan enkripsi in-transit (HTTPS), kebijakan akses minimal, audit log lengkap.

---

Dokumen ini menjadi acuan utama bagi tim desain, frontend, backend, dan QA dalam mengimplementasikan RaportSiswa sesuai fitur yang telah disepakati.

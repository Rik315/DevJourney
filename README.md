# DevJourney 2.2 · Authentication & Database Integration (beta)

DevJourney adalah platform belajar mandiri dari hemzstudio. Beranda, katalog, silabus, roadmap karier, kritik dan saran, profil yang dipublikasikan dan verifikasi sertifikat dapat dibuka tanpa akun. Pilih **Karier → SOC Analyst → Networking Fundamentals** untuk menelusuri contoh jalur. Untuk belajar, menjalankan lab, mengerjakan ujian, atau melihat progres pribadi, masuk dengan akun Supabase yang terverifikasi.

## Menjalankan di VS Code

Gunakan Node.js 22.14 atau lebih baru. Simpan perubahan lokal terlebih dahulu. Jalankan dari folder hasil clone yang berisi `.git` dan `package.json`.

```powershell
git fetch origin
git switch feat/devjourney-v2.2
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

1. Siapkan proyek uji Supabase. Untuk **database baru**, jalankan [schema.sql](supabase/schema.sql), [v2.sql](supabase/v2.sql), [v21.sql](supabase/v21.sql), lalu [v22.sql](supabase/v22.sql) satu per satu di SQL Editor. Untuk **database yang sudah sampai v2.1**, cadangkan data dan jalankan hanya [v22.sql](supabase/v22.sql). Jangan ulangi pembuatan tabel. Periksa bahwa tidak ada kebijakan tambahan yang membuka akses lintas akun.
2. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` dalam `.env.local` dengan nilai proyek yang sama. Jangan masukkan service role ke variabel publik atau mengunggah berkas ini.
3. Aktifkan email dan konfirmasi email di Supabase Auth. Matikan anonymous sign-ins. Daftarkan `http://localhost:3000/login` dalam Redirect URLs. Tambahkan alamat HTTPS yang tepat saat memasang di hosting. Google dan GitHub dapat diaktifkan terpisah.
4. Jalankan `npm run dev`, buka [localhost:3000](http://localhost:3000), daftar, konfirmasi email dan masuk. Buka satu modul, simpan catatan, lalu periksa catatan di akun yang sama dari browser lain.

Tanpa konfigurasi, bagian publik tetap dapat dibuka dan akses belajar ditutup. Verifikasi kredensial memerlukan registri aktif. Gunakan server Next.js untuk menjalankan aplikasi. Membuka index.html secara langsung hanya menampilkan petunjuk.

## Satu katalog kursus

Katalog memiliki 30 kursus, 104 modul dan delapan roadmap. Progres kursus yang sama berlaku di semua jalur. Tautan lama ke `/academy` mengarah ke katalog, modul atau sertifikat yang sesuai.

Setiap modul memuat tambahan panduan pemula dalam bahasa Indonesia dengan skenario, contoh, pertanyaan latihan dan pembahasan di tab Pelajaran. Sebagian bacaan dan soal masih berbahasa Indonesia ketika antarmuka Inggris aktif. Jawaban singkat mengabaikan kapitalisasi, spasi di tepi dan spasi berulang. Padanan Indonesia dan Inggris mengikuti daftar istilah per jawaban. Misalnya, jawaban C pada soal kerahasiaan menerima "Kerahasiaan" dan "CONFIDENTIALITY". Nama berkas, perintah, angka dan identifier tetap mengikuti permintaan soal. Kode program dinilai menurut sintaks dan hasil eksekusi. Pemeriksaan otomatis belum menggantikan ulasan pengajar.

## Cakupan 15 kursus awal

- Delapan jalur karier, 15 kursus dan 46 modul. Baca [panduan kurikulum](docs/CURRICULUM.md) untuk cakupan dan sumber.
- Contoh terurai, cek pemahaman, petunjuk khusus soal, empat lab kode JavaScript dan 42 latihan keputusan berbasis kasus. Ada juga diagram dan simulasi pada modul tertentu. Playground mencakup JavaScript, HTML/CSS dan Python.
- Satu kuis per modul dan satu ujian akhir per kursus. Setiap soal akhir mewakili satu modul. Semua modul harus tuntas. Batas lulus 80% tanpa pembulatan ke atas. Untuk Cybersecurity Fundamentals perlu minimal 7 dari 8, untuk kursus 2 atau 3 modul semua jawaban harus benar.
- Sertifikat Aurora Technology per kursus. Versi lokal dapat dicetak ke PDF dan tidak memiliki QR publik. QR hanya tersedia untuk kredensial terdaftar dengan alamat situs yang dikonfigurasi. Sertifikat menunjukkan penyelesaian belajar mandiri. Identitas peserta tidak diperiksa secara formal.
- Catatan, bookmark, jurnal proyek dengan pembahasan, ekspor README, XP, streak, tema, kontrol gerak, kalender 365 hari dan kritik serta saran. Masukan tanpa koneksi Supabase disimpan di perangkat.
- GitHub bersifat baca. Pengguna dapat menghubungkan akun, melihat kalender kontribusi dan hingga enam repo publik terakhir, menyematkan repo serta meninjau README sebelum membuat commit sendiri. Menuntaskan modul tidak membuat commit GitHub.

## Progres dan akses

Server memeriksa sesi untuk halaman privat. API materi dan penilaian memverifikasi token Supabase. RLS membatasi pembacaan dan penulisan tabel journeys ke pemilik akun. Jika sinkronisasi gagal, periksa koneksi lalu gunakan tombol Coba lagi sebelum menutup tab. Seluruh progres akun disimpan dalam satu baris. Perubahan terakhir dapat menimpa perubahan dari tab lain.

Progres akun yang tersimpan di database tetap dipakai. Data Learning Center v2.1 yang cocok dengan ID akun di browser lama dapat diimpor sekali per kursus. Data Guest lama tidak dihapus atau disalin ke akun. Backup JSON dari Pengaturan berfungsi sebagai arsip. Belum ada impor manual.

Materi lengkap tidak lagi disajikan sebagai aset publik. Pengguna yang memiliki akses ke repository tetap bisa membaca sumbernya. Sebagian jawaban latihan kursus awal tersedia di browser setelah login. Sertifikat adalah bukti belajar mandiri. Lihat [batas keamanan](docs/SECURITY.md).

## Layanan opsional

Biaya dan kuota bergantung pada penyedia. Latihan inti tidak memerlukan Gemini, service role atau OAuth.

1. **OAuth**. Pasang callback milik Supabase di masing-masing provider. Daftarkan URL aplikasi yang berakhir dengan `/login` pada daftar redirect Supabase, termasuk `http://localhost:3000/login` untuk pengembangan. Izinkan manual identity linking jika ingin memakai tombol Hubungkan GitHub. [Dokumentasi GitHub OAuth Supabase](https://supabase.com/docs/guides/auth/social-login/auth-github).
2. **GitHub**. Masuk dengan GitHub untuk sinkronisasi awal. Jika izin tidak lagi tersedia, masuk ulang lewat GitHub. Ringkasan aktivitas tersimpan bersama progres privat. Profil publik opsional menampilkan salinan nama dan tautan proyek yang disematkan. Tarik publikasi untuk menghapus salinan atau terbitkan kembali setelah perubahan.
3. **Registri**. Isi `SUPABASE_SERVICE_ROLE_KEY` hanya pada server dan `DEVJOURNEY_ORIGIN` dengan origin HTTPS publik persis tanpa garis miring akhir. Contoh format `https://belajar.example.org`. Gunakan domain yang stabil. Server menilai ulang bukti yang dikirim setelah peserta menyetujui publikasi. Pindai QR cetak dengan perangkat berbeda, periksa nama, kursus, tanggal, jumlah modul dan ID di `/verify/<ID>`. Gunakan [catatan keamanan](docs/SECURITY.md) untuk pengujian staging.
4. **Tutor**. Isi `GEMINI_API_KEY` dan `GEMINI_MODEL` sesuai model yang tersedia di akun server. Pertanyaan dikirim ke Gemini. Jangan menyertakan rahasia atau data pribadi. Batas internal sepuluh permintaan per akun per hari database, termasuk percobaan setelah kuota diambil bila penyedia gagal. Petunjuk lokal selalu ada.
5. **Admin**. Hanya administrator tepercaya yang boleh memberi `app_metadata.role` bernilai `admin` di Supabase. Tab Admin Studio membuka masukan pengguna. Jangan memakai metadata yang dapat diubah sendiri oleh pengguna untuk otorisasi.

Mulai ulang server setelah mengubah konfigurasi. Bangun ulang untuk perubahan variabel publik. Gunakan hosting dengan runtime Next.js dan HTTPS untuk registri dan tutor. Hosting HTML statis saja tidak menjalankan route API.

## Pengujian pengembang

Dalam lingkungan uji lokal tanpa kunci produksi, jalankan dari direktori proyek.

```powershell
npm ci
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit --omit=dev
```

Kosongkan port 3000 dan 54329 sebelum Playwright. Tes menjalankan server Next.js lokal dan simulasi Supabase di loopback. Variabel opsional `CHROMIUM_PATH` memilih executable Chromium lain. Tes QR memakai registri simulasi dan membaca kembali piksel dari gambar. Tes PostgreSQL menggunakan PGlite dengan peran uji. Keduanya belum menguji akun dan infrastruktur publik sesungguhnya.

## Struktur proyek

- `app/` memuat shell Next.js, API materi, evaluasi, sertifikat dan tutor.
- `curriculum/legacy/` dan `curriculum/guides.json` memuat kurikulum awal. `scripts/study.mjs` merender Markdown dari `curriculum/courses` saat build. `curriculum/legacy/study.js` menambahkan modul ke katalog bersama.
- `public/app.js`, `engine.js`, `art.js`, `journey.css` di folder public mengatur interaksi dan tampilan.
- `scripts/runtime.mjs` membangun katalog publik, materi privat dan rubrik dari materi yang dilacak Git. Jalankan ulang dev atau build setelah mengganti materi.
- `lib/grading.mjs` menilai jawaban untuk registri. Lihat [batas keamanan](docs/SECURITY.md) sebelum membuka pendaftaran publik.


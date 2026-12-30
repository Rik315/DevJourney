# DevJourney 2.1 · Learning Experience Overhaul (beta)

Platform belajar mandiri berbahasa Indonesia dan Inggris dari hemzstudio. Beranda ada di `/`. Coba buka **Karier → SOC Analyst → Networking Fundamentals** untuk menelusuri satu jalur dari awal. Progres kursus yang sama berlaku di semua jalur.

## Menjalankan di VS Code

Gunakan Node.js 22.14 atau lebih baru. Buka terminal di folder hasil clone yang berisi `.git`. Jika sebelumnya sedang mengerjakan perubahan lain, simpan dahulu pekerjaanmu.

```powershell
git fetch origin
git switch feat/devjourney-v2.1
npm ci
npm run dev
```

Buka [localhost:3000](http://localhost:3000) atau alamat yang dicetak Next.js. Jika branch lokal sudah ada, perbarui dengan `git pull --ff-only` setelah berpindah branch. Untuk berkas ZIP, ekstrak seluruh folder dan mulai dari `npm ci` di folder yang berisi package.json.

**Tanpa konfigurasi akun**, kamu bisa langsung belajar. Untuk demo ringan buka `index.html` bersama folder `public`. Penyimpanan file lokal bergantung pada browser. Playground Python versi file memerlukan internet. Versi Next.js menyiapkan Pyodide saat predev atau prebuild. Gunakan Next.js untuk menguji layanan server.

## Satu katalog kursus

Buka [Kursus](http://localhost:3000/paths) melalui Next.js. Katalog menggabungkan 30 kursus dan 104 modul dalam satu tampilan. Cari topik atau pilih salah satu dari delapan roadmap karier. Semua kursus menggunakan halaman silabus, tab Pelajaran, Lab dan Ujian Modul, dasbor, catatan, XP serta koleksi sertifikat yang sama.

Tautan lama ke `/academy` otomatis diarahkan ke katalog atau bagian kursus terkait. Saat membuka aplikasi dengan profil yang sama di browser dan alamat situs semula, progres dari Learning Center lama akan disalin satu kali per kursus. Data asal tetap ada. Modul yang sudah selesai sebelum penggabungan mendapat XP tanpa menambah tanggal belajar fiktif.

Baca [catatan implementasi dan batas v2.1](docs/V21.md). Untuk registri kursus Gelombang 1–3, pastikan migrasi `supabase/v21.sql` telah dijalankan setelah v2. Penggabungan tampilan ini tidak memerlukan migrasi SQL tambahan. Versi demo HTML statis hanya memuat materi awal.

## Cakupan 15 kursus awal

- Delapan jalur karier, 15 kursus dan 46 modul. Baca [panduan kurikulum](docs/CURRICULUM.md) untuk cakupan dan sumber.
- Contoh terurai, cek pemahaman, petunjuk khusus soal, empat lab kode JavaScript dan 42 latihan keputusan berbasis kasus. Ada juga diagram dan simulasi pada modul tertentu. Playground mencakup JavaScript, HTML/CSS dan Python.
- Satu kuis per modul dan satu ujian akhir per kursus. Setiap soal akhir mewakili satu modul. Semua modul harus tuntas. Batas lulus 80% tanpa pembulatan ke atas. Untuk Cybersecurity Fundamentals perlu minimal 7 dari 8, untuk kursus 2 atau 3 modul semua jawaban harus benar.
- Sertifikat Aurora Technology per kursus. Versi lokal dapat dicetak ke PDF dan tidak memiliki QR publik. QR hanya tersedia untuk kredensial terdaftar dengan alamat situs yang dikonfigurasi. Sertifikat menunjukkan penyelesaian belajar mandiri. Identitas peserta tidak diperiksa secara formal.
- Catatan, bookmark, jurnal proyek dengan pembahasan, ekspor README, XP, streak, tema, kontrol gerak, kalender 365 hari dan kritik serta saran. Masukan tanpa koneksi Supabase disimpan di perangkat.
- GitHub bersifat baca. Pengguna dapat menghubungkan akun, melihat kalender kontribusi dan hingga enam repo publik terakhir, menyematkan repo serta meninjau README sebelum membuat commit sendiri. Menuntaskan modul tidak membuat commit GitHub.

## Penyimpanan dan perpindahan dari v1

Profil tamu terikat pada browser dan origin. Masuk dengan akun membuka profil terpisah. Ekspor progres melalui Pengaturan sebelum berpindah perangkat atau menghapus data. Ekspor adalah arsip JSON, belum ada impor otomatis. Untuk sertifikat publik, belajar dari akun yang sama sejak awal.

Jika memakai penyimpanan v1 pada origin dan profil yang sama, riwayat XP serta catatan dengan ID lama dipertahankan. Selesaikan cek, lab dan kuis v2 untuk membuka ujian. Sertifikat per materi lama tidak dikonversi menjadi bukti lulus satu kursus. Hindari membuka v1 dan v2 bersamaan untuk akun yang sama. Sinkronisasi menulis satu salinan profil, perubahan terakhir bisa menggantikan perubahan sebelumnya.

## Mengaktifkan layanan opsional

Salin `.env.example` ke `.env.local`. Jangan unggah rahasia ke repository. Biaya penyedia dan kuota tergantung pengaturan akun masing-masing. Semua latihan inti dapat dipakai tanpa kunci API berbayar.

1. **Supabase**. Pada proyek baru jalankan [schema.sql](supabase/schema.sql) satu kali, lalu [v2.sql](supabase/v2.sql). Untuk database v1 yang sudah memakai schema.sql, buat cadangan dan jalankan hanya v2.sql. Uji dahulu di staging. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
2. **Login**. Aktifkan email dan provider Google atau GitHub yang dipakai. Pasang callback milik Supabase di masing-masing provider. Daftarkan URL aplikasi yang berakhir dengan `/login` pada daftar redirect Supabase, termasuk `http://localhost:3000/login` untuk pengembangan. Izinkan manual identity linking jika ingin memakai tombol Hubungkan GitHub. [Dokumentasi GitHub OAuth Supabase](https://supabase.com/docs/guides/auth/social-login/auth-github).
3. **GitHub**. Masuk dengan GitHub untuk sinkronisasi awal. Jika izin tidak lagi tersedia, masuk ulang lewat GitHub. Ringkasan aktivitas tersimpan bersama progres privat. Profil publik opsional menampilkan salinan nama dan tautan proyek yang disematkan. Tarik publikasi untuk menghapus salinan atau terbitkan kembali setelah perubahan.
4. **Registri**. Isi `SUPABASE_SERVICE_ROLE_KEY` hanya pada server dan `DEVJOURNEY_ORIGIN` dengan origin HTTPS publik persis tanpa garis miring akhir. Contoh format `https://belajar.example.org`. Gunakan domain yang stabil. Server menilai ulang bukti yang dikirim setelah peserta menyetujui publikasi. Pindai QR cetak dengan perangkat berbeda, periksa nama, kursus, tanggal, jumlah modul dan ID di `/verify/<ID>`. Gunakan [catatan keamanan](docs/SECURITY.md) untuk pengujian staging.
5. **Tutor**. Isi `GEMINI_API_KEY` dan `GEMINI_MODEL` sesuai model yang tersedia di akun server. Pertanyaan dikirim ke Gemini. Jangan menyertakan rahasia atau data pribadi. Batas internal sepuluh permintaan per akun per hari database, termasuk percobaan setelah kuota diambil bila penyedia gagal. Petunjuk lokal selalu ada.
6. **Admin**. Hanya administrator tepercaya yang boleh memberi `app_metadata.role` bernilai `admin` di Supabase. Tab Admin Studio membuka masukan pengguna. Jangan memakai metadata yang dapat diubah sendiri oleh pengguna untuk otorisasi.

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

Kosongkan port 3000 sebelum Playwright. Tes membuat server produksi lokal sendiri. Variabel opsional `CHROMIUM_PATH` memilih executable Chromium lain. Tes QR memakai registri simulasi dan membaca kembali piksel dari gambar. Tes PostgreSQL menggunakan PGlite dengan peran uji. Keduanya belum menguji akun dan infrastruktur publik sesungguhnya.

## Struktur proyek

- `app/` memuat shell Next.js, API sertifikat dan tutor.
- `public/courses.js`, `public/academy.js`, `public/workshops.js` memuat kurikulum awal. `scripts/study.mjs` merender Markdown dari `curriculum/courses` saat build. `public/study.js` menambahkan modul ke katalog bersama.
- `public/app.js`, `engine.js`, `art.js`, `journey.css` di folder public mengatur interaksi dan tampilan.
- `scripts/runtime.mjs` menyalin runtime dan membangun rubrik dari materi yang dilacak Git. Jalankan ulang dev atau build setelah mengganti materi.
- `lib/grading.mjs` menilai jawaban untuk registri. Lihat [batas keamanan](docs/SECURITY.md) sebelum membuka pendaftaran publik.


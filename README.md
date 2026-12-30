# DevJourney

**Learn. Build. Evolve.** Aplikasi belajar mandiri dari hemzstudio. Versi awal ini memuat 24 materi pengantar dalam 8 jalur. Bahasa Indonesia dan Inggris tersedia dari navigasi atas.

[Unduh ZIP branch pengembangan](https://github.com/Rik315/DevJourney/archive/refs/heads/feat/devjourney.zip) · [Riwayat pengujian](https://github.com/Rik315/DevJourney/actions)

## Coba di Windows tanpa instalasi

1. Unduh ZIP, klik kanan dan pilih **Extract All**. Pertahankan susunan folder, terutama `public`.
2. Buka `index.html` di Chrome atau Edge. Klik **Coba Demo** untuk satu pertanyaan, atau **Mulai Belajar** untuk membuat profil lokal.
3. Pilih **Programming Fundamentals → Fungsi & nilai balik**. Baca contoh, kerjakan lab, lalu lulus kuis. Setiap kelulusan pertama memberi 100 XP, 10 gems dan satu sertifikat Aurora.
4. Pada sertifikat, pilih **Cetak / simpan PDF**. Gunakan orientasi lanskap, aktifkan grafis latar belakang dan matikan header/footer browser jika perlu.

Progres disimpan di localStorage pada browser dan alamat yang sama. Memindahkan folder atau membuka salinan baru bisa menghasilkan profil lokal terpisah. Gunakan **Dasbor → Pengaturan → JSON** untuk mengekspor data. Belum ada impor otomatis. Catatan, draf, dan nama pada ekspor bersifat pribadi. Jangan commit berkas ekspor.

## Menjalankan Next.js

Gunakan Node.js 22.14 atau lebih baru. Dari folder proyek, jalankan perintah berikut di terminal.

```sh
npm install
npm run dev
```

Buka [localhost:3000](http://localhost:3000). Pada Next.js, rute menggunakan path seperti `/learn/0-0`. Versi tanpa server menggunakan hash seperti `#/learn/0-0`. Keduanya memakai berkas aplikasi yang sama. Halaman `/` selalu menampilkan beranda. Belum ada deployment publik.

| Bagian | Kemampuan pada rilis ini |
|---|---|
| Belajar | Jalur bebas, contoh, petunjuk, sumber, lab wajib, kuis, marka, catatan, laporan koreksi |
| Playground | Konsol JavaScript, pratinjau HTML/CSS tanpa skrip, Python via Pyodide. Next.js menyajikan runtime lokal setelah instalasi npm. Versi index.html mengunduh runtime dari jsDelivr dan memerlukan internet |
| Progres | Target harian, level, streak lokal berdasarkan kelulusan baru, peta aktivitas 28 hari, lencana, penukaran gems untuk warna aksen |
| Proyek | Brief dan jurnal proyek mandiri per jalur. Tidak ada pemeriksaan proyek otomatis |
| Sertifikat | Cetak ke PDF, ID unik, dan QR pada Next.js. ID hanya dicocokkan dengan profil yang sedang aktif |
| Kritik dan saran | Tersimpan lokal dan bisa diekspor jika cloud belum dikonfigurasi. Dengan Supabase, tiket masuk ke pengelola |
| Tutor | Petunjuk bawaan tanpa koneksi. Gemini opsional untuk pertanyaan terkait materi melalui API server |

## Sambungan opsional

Aplikasi bisa digunakan tanpa kredensial. Untuk mengaktifkan fitur server, salin `.env.example` menjadi `.env.local` lalu mulai ulang Next.js setelah mengisi variabel. Jangan mengunggah rahasia ke GitHub.

1. Gunakan proyek Supabase baru. Jalankan [skema](supabase/schema.sql) satu kali lewat SQL Editor. Isikan URL dan publishable key ke dua variabel `NEXT_PUBLIC_SUPABASE_*`. Jangan gunakan service role.
2. Aktifkan [email dan kata sandi](https://supabase.com/docs/guides/auth/passwords) atau [Google](https://supabase.com/docs/guides/auth/social-login/auth-google). Izinkan redirect ke `http://localhost:3000/login` dan URL produksi yang benar jika nanti dihosting. Buka `/login`. Profil akun dan profil lokal terpisah. Sinkronisasi memakai salinan profil terakhir, sehingga hindari mengedit profil yang sama di beberapa tab sekaligus.
3. Untuk admin, tetapkan `app_metadata.role` ke `admin` hanya lewat administrasi tepercaya. Login ulang dan buka `/admin` untuk membaca dan menutup tiket. Pengguna biasa tidak mendapat hak baca tiket. Sebelum penggunaan publik, tambahkan proteksi spam dan kebijakan retensi data untuk formulir tamu.
4. Untuk Journey AI, isikan `GEMINI_API_KEY` dan `GEMINI_MODEL` di sisi server sesuai [dokumentasi Gemini](https://ai.google.dev/gemini-api/docs/text-generation). Hanya judul, bahasa dan pertanyaan yang disampaikan ke penyedia. Jangan kirim rahasia. Batas aplikasi 10 permintaan per akun per hari. Tetapkan juga batas penggunaan di penyedia. Kuota gratis tidak dijamin.
5. Untuk Vercel, pilih preset Next.js, gunakan branch pengembangan untuk preview dan atur variabel lingkungan sesuai kebutuhan. Pertahankan `main` sampai perubahan disetujui.

## Referensi dan batasan

Materi ditulis mandiri dengan referensi yang dapat dibuka per pelajaran. Empat lab menguji fungsi JavaScript dan 20 lainnya berupa keputusan berdasarkan contoh kasus. Mobile dan desktop membahas konsep lewat simulasi, tanpa emulator atau SDK native. SOC dan White Hat memakai data fiktif untuk triase, desain kontrol, etika, dan pelaporan. Jalur ini merupakan pengantar, tanpa afiliasi, akreditasi, atau jaminan kelulusan ujian profesi.

- [CS50x](https://cs50.harvard.edu/x/), [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/core/), [Next.js App Router](https://nextjs.org/docs/app), [Pro Git](https://git-scm.com/book/en/v2)
- [Android Basics with Compose](https://developer.android.com/courses/android-basics-compose/course), [Flutter](https://docs.flutter.dev/learn/pathway), [Qt for Python](https://doc.qt.io/qtforpython-6/tutorials/index.html)
- [NIST CSF](https://www.nist.gov/cyberframework), [NICE](https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center), [SC-200](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-200), [NIST SP 800-61r3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), [OWASP Top 10](https://owasp.org/Top10/2025/)

Penilaian dan sertifikat berada di sisi klien untuk belajar mandiri, sehingga dapat diubah pemilik profil. Untuk kredensial publik perlu penilaian tepercaya di server dan registri independen. Editor menggunakan textarea, bukan IDE lengkap. Gunakan kode latihan sendiri saja. Worker memiliki batas waktu, tanpa batas memori terjamin. Fitur lanjutan seperti kurikulum penuh, ujian modul, editor multi-file, dan pengelolaan materi melalui admin masih di luar rilis ini.

## Pengujian

```sh
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Hentikan server dev sebelum pengujian browser. Playwright akan menjalankan server produksi pada port 3000. Gunakan lingkungan tanpa konfigurasi cloud untuk pengujian lokal. Tes Python memanfaatkan runtime dari paket npm yang disiapkan sebelum build. Fitur akun, pengiriman tiket cloud, dan respons Gemini perlu diuji terpisah dengan proyek uji dan kredensial sendiri.

## Struktur

- `app/` memuat shell Next.js dengan TypeScript dan endpoint tutor.
- `public/courses.js` memuat materi, sumber, kasus dan kuis. Pertahankan ID materi yang sudah digunakan saat menambah konten.
- `public/engine.js` mengelola skor dan runtime browser. `public/app.js` menangani navigasi, profil dan interaksi.
- `public/art.js` menggambar pemandangan dan ikon. `public/journey.css` berisi tema, responsivitas, gerakan dan format cetak.
- `supabase/` dan `tests/` memuat skema database dan pengujian.


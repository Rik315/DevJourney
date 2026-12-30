# Batas keamanan beta

Tinjauan defensif ini mencakup aliran data aplikasi dan pengujian fungsional di lingkungan lokal. Belum ada pentest independen, pengujian beban atau verifikasi konfigurasi hosting milik operator.

## Kontrol yang diterapkan

| Area | Perlindungan | Batas |
| --- | --- | --- |
| Teks pengguna | Nama, catatan dan umpan balik di-escape saat dirender. Respons tutor memakai textContent. Tautan repositori dibatasi ke pola pemilik/repo pada github.com. | Template aplikasi masih menggunakan innerHTML. Tinjau setiap interpolasi baru sesuai konteksnya. CSP halaman utama membatasi framing, object dan form, belum menggunakan nonce untuk script. |
| Database | Kueri aplikasi memakai metode Supabase dan argumen terpisah. RLS membatasi progres dan perubahan profil sesuai auth.uid(). Akses admin feedback berasal dari app_metadata. | Uji kebijakan pada proyek staging dengan konfigurasi peran aktual, termasuk setelah migrasi. |
| Registri | Server memeriksa origin HTTPS, token melalui getUser, persetujuan, panjang input, indeks kursus dan satu set jawaban lengkap. Hanya peran server yang mendapat akses tabel credentials. Satu penerbitan per pemilik dan kursus. | Nama diisi peserta. Kunci latihan tersedia di klien untuk belajar mandiri. Penilaian ulang tidak membuktikan identitas, durasi belajar atau keaslian pekerjaan. |
| Laboratorium | JavaScript dan Python peserta berjalan di worker dengan batas waktu dalam iframe sandbox. HTML pratinjau memakai sandbox terpisah. Pemeriksa server membaca subset AST numerik berbatas dan tidak menjalankan JavaScript kiriman pengguna. | JavaScript valid di browser dengan sintaks di luar subset dapat ditolak registri. Batas waktu tidak menjamin batas memori. Gunakan kode dan data latihan saja. |
| Identitas | Halaman belajar memakai cookie Supabase yang diperiksa server. API materi dan evaluasi memvalidasi bearer token melalui getUser. Akun anonim ditolak. Sinkronisasi GitHub meminta izin baca profil dan email. Profil publik hanya memuat ID, nama dan repo yang dipilih. | Sesi Supabase dan data lokal dari versi lama bisa tersimpan di perangkat. Jangan berbagi profil browser. Salinan profil publik dapat dibaca pihak lain termasuk melalui API tabel. |
| Tutor | Pemeriksaan sesi dan kuota database dilakukan sebelum permintaan ke Gemini. Kunci tetap di server. | Penyedia menerima pertanyaan dan topik. Biaya serta kebijakan data perlu ditinjau operator. |

## Pemeriksaan sebelum peluncuran

- Gunakan data latihan di staging. Pasang HTTPS, daftar redirect yang sempit, cadangan dan kebijakan retensi. Simpan service role dan kunci Gemini di pengelola rahasia server. Ganti kunci yang pernah terekspos.
- Batasi laju request pada jaringan hosting untuk autentikasi, penerbitan, verifikasi dan tutor. Lindungi juga jalur feedback langsung ke Supabase dari spam. Jangan mencatat token, isi catatan, kode peserta atau jawaban ke log publik.
- Siapkan dua akun uji. Pastikan pengguna kedua hanya melihat profil yang sengaja dipublikasikan, tanpa catatan atau skor. Periksa bahwa menonaktifkan profil menghilangkan salinan publik. Coba sinkronisasi GitHub dengan akun uji yang bersedia. Jangan meminta akses tulis repositori.
- Selesaikan satu kursus dari akun uji. Periksa persetujuan, penerbitan tunggal dan QR cetak dari perangkat kedua tanpa login. Cocokkan domain resmi, ID, nama dan judul dengan catatan server. Pencabutan dilakukan operator tepercaya melalui kolom revoked. Setelah itu verifikasi publik harus menampilkan status dicabut. Menghapus profil publik tidak menghapus sertifikat.
- Latih pemulihan database dan tinjau aturan penghapusan akun. Foreign key memakai penghapusan berantai untuk progres, profil dan kredensial. Siapkan prosedur koreksi nama dan kontak privasi sebelum menerima pengguna umum.

## Cakupan tes

Tes PGlite menjalankan migrasi pada basis data sementara dengan identitas tiruan. Tes browser menguji alur lokal serta encoder QR nyata dengan respons registri simulasi. Tes tersebut tidak menggunakan kredensial atau akun produksi. Pemeriksaan dependensi hanya mencakup advisori yang dikenal saat dijalankan.

Bacaan untuk pemelihara meliputi [pencegahan XSS](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html), [pencegahan SQL injection](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) dan [RLS Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security).


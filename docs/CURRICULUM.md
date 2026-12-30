# Panduan pembelajaran v2

## Cara memilih jalur

Buka Karier, pilih pekerjaan, lalu baca kursus dari atas ke bawah. Jalur disusun sebagai rekomendasi dan peserta boleh membuka topik yang sudah dikenal. Kursus yang sama memakai satu progres, walaupun muncul pada beberapa jalur. Untuk pemula yang ingin mencoba sehari, pilih satu modul dan kerjakan sampai bisa menjelaskan alasan jawabannya kepada teman.

| Tujuan | Urutan kursus yang disarankan |
| --- | --- |
| Frontend Developer | Programming Fundamentals → Git & GitHub → Web Development → HTTP & API Design → Software Engineering |
| Backend Developer | Programming Fundamentals → Git & GitHub → Networking Fundamentals → HTTP & API Design → Relational Databases → Cybersecurity Fundamentals → Software Engineering |
| Full Stack Developer | Programming Fundamentals → Git & GitHub → Web Development → Networking Fundamentals → HTTP & API Design → Relational Databases → Cybersecurity Fundamentals → Software Engineering |
| Mobile Developer | Programming Fundamentals → Git & GitHub → Mobile Development → HTTP & API Design → Relational Databases → Software Engineering |
| Desktop Developer | Programming Fundamentals → Git & GitHub → Desktop Development → Relational Databases → Software Engineering |
| SOC Analyst | Networking Fundamentals → Linux Fundamentals → Windows Fundamentals → Cybersecurity Fundamentals → SIEM Fundamentals → SOC Analyst |
| Ethical Hacker | Networking Fundamentals → Linux Fundamentals → Windows Fundamentals → Cybersecurity Fundamentals → HTTP & API Design → White Hat |
| Software Engineer | Programming Fundamentals → Git & GitHub → Software Engineering → Networking Fundamentals → Relational Databases → HTTP & API Design → Cybersecurity Fundamentals |

## Ruang lingkup dan sumber

Materi pengantar ditulis untuk DevJourney dengan contoh fiktif. Organisasi rujukan tidak menerbitkan atau mengesahkan sertifikat hemzstudio. Urutan materi merupakan pilihan editorial DevJourney. Versi beta belum ditinjau sepenuhnya oleh pengajar independen. Setiap modul menautkan sumber bacaan di bagian referensi.

| Kursus | Modul | Hasil belajar dan bacaan |
| --- | ---: | --- |
| Programming Fundamentals | 3 | Telusuri input, kondisi dan akumulasi data. [CS50x](https://cs50.harvard.edu/x/) dan [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/core/) |
| Web Development | 3 | Pilih elemen, hitung kolom, dan petakan rute. [MDN](https://developer.mozilla.org/en-US/curriculum/core/) dan [Next.js App Router](https://nextjs.org/docs/app/getting-started/layouts-and-pages) |
| Mobile Development | 3 | Kenali tipe, state, dan penataan widget. [Android Basics with Compose](https://developer.android.com/courses/android-basics-compose/course) dan [Flutter](https://docs.flutter.dev/learn/pathway) |
| Desktop Development | 3 | Telusuri event loop, signal, slot dan layout. [Qt for Python](https://doc.qt.io/qtforpython-6/tutorials/index.html) |
| Software Engineering | 3 | Pisahkan perubahan dan uji batas serta regresi. [Pro Git](https://git-scm.com/book/en/v2) dan [Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices) |
| Cybersecurity Fundamentals | 8 | Bedakan kerahasiaan, integritas dan ketersediaan. Tentukan hak minimum, ukur pemulihan, petakan risiko, bedakan faktor identitas, lindungi data, tinjau pemeliharaan dan susun respons insiden. [NIST CSF](https://www.nist.gov/cyberframework), [IAM](https://www.nist.gov/identity-access-management) dan [SP 800-61 Rev. 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final) |
| SOC Analyst | 3 | Prioritaskan alert, cocokkan waktu dan susun serah terima. [Panduan SC-200](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-200) |
| White Hat | 3 | Tentukan izin, petakan kontrol dan laporkan temuan secara bertanggung jawab pada kasus fiktif. [NICE](https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center), [OWASP Top 10](https://owasp.org/Top10/2025/) dan [panduan pelaporan](https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html) |
| Networking Fundamentals | 3 | Bedakan gateway, cache DNS dan respons HTTP. [MDN Web Mechanics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work) |
| SIEM Fundamentals | 3 | Normalisasi log, periksa batas waktu, ukur presisi dan recall. [Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/overview) |
| Relational Databases | 3 | Hubungkan kunci, filter nilai dan hitung agregasi. [Tutorial PostgreSQL](https://www.postgresql.org/docs/current/tutorial.html) |
| HTTP & API Design | 2 | Bedakan status, isi dan lokasi hasil pembuatan sumber daya. [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) |
| Linux Fundamentals | 2 | Baca izin dasar dan pilih jurnal layanan. [GNU Coreutils](https://www.gnu.org/s/coreutils/manual/coreutils.pdf#page=255) dan [journalctl](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html) |
| Windows Fundamentals | 2 | Telaah grup dan konteks event. [Kontrol akses](https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control) dan [Event schema](https://learn.microsoft.com/en-us/windows/win32/wes/eventschema-eventtype-complextype) |
| Git & GitHub | 2 | Bedakan berkas kerja, staging dan commit. Tinjau perubahan pada branch terpisah. [Pro Git](https://git-scm.com/book/en/v2) |

## Contoh pembahasan pengajar

Pada SIEM Fundamentals, ajak peserta menandai pukul 12.05 di dua jendela sebelum menyentuh filter. Ambil jendela pertama dari 12.00 hingga sebelum 12.05 dan jendela kedua dari 12.05 hingga sebelum 12.10. Akun A muncul pukul 12.00, 12.04 dan 12.05. Dua kejadian masuk jendela pertama dan satu masuk jendela kedua. Jika jumlahnya empat, peserta mungkin menghitung batas dua kali. Jika hanya dua, minta mereka meninjau kembali batas kiri. Sesudahnya ganti akun ke B dan minta mereka membedakan hasil kosong dari kegagalan sistem mengambil data.

Gunakan jurnal proyek untuk menilai kemampuan menjelaskan keputusan. Periksa tiga hal secara terpisah.

1. Peserta menuliskan masukan, satuan dan asumsi.
2. Orang lain dapat mengulangi langkahnya dan mendapatkan hasil serupa.
3. Peserta dapat menyebutkan keterbatasan kesimpulan serta bukti tambahan yang diperlukan.

Proyek bersifat mandiri. Aplikasi belum memberikan nilai otomatis atas kualitas tulisan atau proyek eksternal. Kuis dan ujian memakai pencocokan jawaban singkat tanpa membedakan kapitalisasi. Jawaban yang bermakna sama dengan format berbeda dapat ditolak. Laporkan butir ambigu melalui tautan koreksi pada modul terkait.

## Sebelum merevisi materi

Pertahankan ID kursus dan modul lama agar catatan serta progres tetap sesuai. Cocokkan isi dengan dokumentasi primer, selesaikan kasus tanpa melihat kunci, cek bahwa tiap pilihan salah punya alasan yang jelas, lalu minta pengajar lain mengulanginya. Uji kedua bahasa dan setiap perubahan rubrik. Bila menambah kursus, perbarui juga batas ID database, peta jalur, angka di beranda dan tes. Catat perubahan penilaian karena jawaban yang pernah diterima versi lama bisa berbeda.


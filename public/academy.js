// Keep v1 lesson identifiers stable for notes and personal activity history.
// A workshop contains a worked problem, a prediction, feedback and an independent transfer question.
(function build(tracks) {
const course=(name,icon,color,desc,project)=>tracks.push({id:tracks.length,name,icon,color,desc,project,lessons:[]})
const module=(track,title,source,concept,example,task,options,hint,question,answers)=>{
 const index=tracks[track].lessons.length
 tracks[track].lessons.push({track,index,id:track+'-'+index,title,source,concept,example,task,options,hint,question,answers})
}
const nist='https://www.nist.gov/cyberframework', net='https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work', soc='https://learn.microsoft.com/en-us/azure/sentinel/overview', sql='https://www.postgresql.org/docs/current/tutorial.html', http='https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',git='https://git-scm.com/book/en/v2'
course('Networking Fundamentals','globe','#56ccff','Ikuti perjalanan permintaan web dari laptop ke server.|Follow a web request from laptop to server.','Gambar jalur laptop sampai server, tandai titik kegagalan dan buktinya.|Draw the route from laptop to server with failure points and evidence.')
course('SIEM Fundamentals','pulse','#73dbcc','Baca event, korelasikan sumber dan evaluasi aturan.|Read events, correlate sources and evaluate rules.','Dokumentasikan dua sumber log, aturan, dan hasil tinjauan alarm.|Document two log sources, a rule and alert review results.')
course('Relational Databases','branch','#ffc37c','Modelkan hubungan data dan baca hasil SQL.|Model relationships and interpret SQL results.','Buat skema kursus dan pendaftaran beserta tiga pertanyaan bisnis.|Design a course and enrollment schema with three business questions.')
course('HTTP & API Design','code','#99aaff','Rancang kontrak layanan dari sudut pandang klien.|Design service contracts from the client perspective.','Tulis kontrak API perpustakaan dan uji perilaku untuk data kosong.|Document a library API contract and test empty responses.')
course('Linux Fundamentals','terminal','#ffd578','Baca izin dan catatan layanan Linux.|Interpret Linux permissions and service logs.','Buat panduan operasional untuk satu layanan dan izin berkasnya.|Document a service and the permissions on its files.')
course('Windows Fundamentals','monitor','#83baff','Telusuri identitas dan peristiwa Windows.|Trace Windows identities and events.','Susun kronologi perubahan akun dengan sumber bukti.|Build a timeline of account changes with evidence.')
course('Git & GitHub','branch','#b0a5ff','Pelajari branch, staging, commit, dan review.|Learn branches, staging, commits and review.','Buat branch dokumentasi, tinjau diff lalu ajukan pull request di repo latihan.|Create a documentation branch, review its diff and open a pull request in a practice repo.')
const iam='https://www.nist.gov/identity-access-management'
module(5,'Aset, ancaman dan risiko|Assets, threats and risk',nist,
'Risiko menjelaskan kemungkinan suatu kejadian serta dampaknya bagi tujuan organisasi. Aset adalah sesuatu yang bernilai. Ancaman bisa memanfaatkan kelemahan sehingga aset terdampak.|Risk considers likelihood and impact on objectives. Assets have value. A threat may make use of a weakness and affect an asset.',
'Asset: grade records\nWeakness: only one copy\nEvent: disk failure',
'Pilih dampak yang langsung dialami sekolah.|Choose the direct impact on the school.',['Nilai tidak dapat diakses|Grades unavailable','Disk rusak|Disk failure','Satu salinan|Single copy'],'Pisahkan penyebab dengan akibat bagi pengguna.|Separate the cause from the user impact.',
'Apa kelemahan dalam contoh?|What is the weakness?',['Satu salinan|Single copy','Nilai|Grades','Sekolah|School'])
module(5,'Identitas dan MFA|Identity and MFA',iam,
'Autentikasi memastikan siapa yang masuk. MFA menggunakan bukti dari kategori berbeda, misalnya sesuatu yang diketahui dan sesuatu yang dimiliki. Dua rahasia yang dihafal masih satu kategori.|Authentication establishes who is signing in. MFA uses distinct factor categories such as knowledge and possession. Two memorized secrets are still one category.',
'A. PIN + password\nB. Password + physical security key\nC. Password + security question',
'Pilih kombinasi dua kategori faktor.|Choose a combination of different factor categories.',['B','A','C'],'Kunci fisik membuktikan kepemilikan.|A hardware key provides possession evidence.',
'Pemeriksaan hak edit setelah masuk disebut apa?|What checks edit rights after sign-in?',['Otorisasi|Authorization','Autentikasi|Authentication','Enkripsi|Encryption'])
module(5,'Perlindungan data|Protecting data','https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html',
'Enkripsi menjaga kerahasiaan data dengan bantuan kunci. TLS mengamankan komunikasi antara dua titik. Keamanan berkas yang telah diunduh juga bergantung pada perangkat, izin, dan cara penyimpanannya.|Encryption protects confidentiality using keys. TLS protects communication between endpoints. A downloaded file also depends on device, permission and storage controls.',
'Browser → HTTPS → Portal\nDownload → Shared computer → Downloads',
'Data tertinggal di folder bersama. Kontrol paling relevan?|A file is left in a shared folder. Most relevant control?',['Ruang penyimpanan privat|Private storage','Tambah bandwidth|More bandwidth','Ganti warna tombol|Change button color'],'Cari lokasi salinan terakhir.|Consider where the last copy lives.',
'Apa cakupan TLS pada diagram?|Which part does TLS cover?',['Browser ↔ Portal','Downloads','All copies'])
module(5,'Pemeliharaan perangkat|Device maintenance',nist,
'Pembaruan perangkat lunak dapat memperbaiki kelemahan yang diketahui. Inventaris aset memudahkan tim menentukan perangkat yang perlu diperbarui, pemiliknya dan waktu pemeliharaan.|Updates can fix known weaknesses. An inventory helps identify affected devices, owners and maintenance windows.',
'Required release: 3.2\nKiosk A: 3.2\nKiosk B: 3.1\nKiosk C: unknown',
'Perangkat mana yang pasti di bawah standar?|Which device is confirmed below standard?',['B','C','A'],'Belum diketahui berbeda dari terbukti tertinggal.|Unknown differs from confirmed outdated.',
'Apa tindak lanjut untuk C?|What should happen to C?',['Verifikasi versi|Check version','Tandai patuh|Mark compliant','Abaikan|Ignore'])
module(5,'Respons insiden|Incident response','https://csrc.nist.gov/pubs/sp/800/61/r3/final',
'Respons insiden mengoordinasikan analisis, pembatasan dampak dan pemulihan. Catatan yang presisi membantu petugas berikutnya mengetahui mana fakta, dugaan dan keputusan yang sudah diambil.|Incident response coordinates analysis, containment and recovery. Precise notes separate facts, hypotheses and prior decisions for the next responder.',
'14:00 report received\n14:05 access paused by owner\n14:12 review in progress',
'Pilih status yang didukung catatan.|Choose the supported status.',['Dampak dibatasi, peninjauan berlangsung|Access paused, review ongoing','Selesai|Resolved','Data pasti hilang|Data definitely lost'],'Baca entri terakhir.|Read the latest entry.',
'Apa yang perlu diuji sebelum menutup pemulihan?|What needs validation before closing recovery?',['Fungsi dan keamanan layanan|Service function and safety','Warna logo|Logo color','Jam makan|Break time'])
module(8,'Jaringan lokal & gateway|Local networks & gateways',net,
'Jaringan menghubungkan perangkat agar dapat bertukar data. Switch meneruskan frame dalam jaringan lokal. Router memindahkan paket antarjaringan. Gateway bawaan merupakan pilihan ketika tidak ada rute yang lebih khusus.|Networks let devices exchange data. Switches forward frames locally and routers forward packets across networks. The default gateway is used when no more specific route applies.',
'Laptop 10.1.2.8/24\nPrinter 10.1.2.60/24\nGateway 10.1.2.1\nServer 10.1.3.19/24',
'Pilih tujuan yang memerlukan router pada contoh tanpa rute tambahan.|Which destination needs a router here without extra routes?',['Server','Printer','Laptop'],'Pada /24, bandingkan tiga oktet awal.|Compare the first three octets for /24.',
'Siapa yang meneruskan paket antarjaringan?|Who forwards between networks?',['Router','Switch L2','Printer'])
module(8,'DNS dan nama layanan|DNS and service names','https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name',
'DNS mengaitkan nama dengan record. Record A memuat alamat IPv4, sedangkan AAAA memuat IPv6. Resolver dapat memakai jawaban yang disimpan sementara untuk menghindari pencarian berulang.|DNS associates names with records. A records hold IPv4 addresses and AAAA records hold IPv6 addresses. Resolvers cache answers to avoid repeated lookups.',
'09:00 portal.example A 192.0.2.8 TTL 300\n09:01 authority updated to 192.0.2.9',
'Kapan TTL cache awal berakhir jika tidak disegarkan?|When does the original TTL expire without refresh?',['09:05','09:01','14:00'],'TTL ini dalam detik.|This TTL is in seconds.',
'Jenis record untuk IPv6?|Record type for IPv6?',['AAAA','A','MX'])
module(8,'Dari koneksi ke HTTP|From connection to HTTP',http,
'Pada HTTPS melalui TCP, koneksi transport dibentuk sebelum negosiasi TLS dan pertukaran pesan HTTP. Urutan ini membantu membaca catatan kegagalan. HTTP/3 memakai QUIC dan memiliki urutan berbeda.|For HTTPS over TCP, a transport connection precedes TLS negotiation and HTTP messages. This order helps interpret failures. HTTP/3 uses QUIC and has a different flow.',
'DNS OK → TCP OK → TLS OK → HTTP 404',
'Lapisan mana mengirim kode 404?|Which layer returned 404?',['HTTP','DNS','TCP'],'Cari hasil paling akhir.|Inspect the last result.',
'Apakah 404 membuktikan DNS gagal?|Does 404 establish a DNS failure?',['Tidak|No','Ya|Yes','Selalu|Always'])
module(9,'Sumber dan normalisasi log|Log sources and normalization',soc,
'SIEM mengumpulkan peristiwa keamanan dari berbagai sumber untuk pencarian dan penyelidikan. Normalisasi memetakan kolom berbeda ke makna yang seragam. Simpan juga bentuk mentah agar transformasi bisa ditinjau.|A SIEM collects events from many sources for search and investigation. Normalization maps different fields to consistent meanings. Retain raw records to review transformations.',
'Mail   principal=sari result=ok\nPortal username=sari outcome=success',
'Pasangan kolom apa yang mengidentifikasi pengguna?|Which fields identify users?',['principal + username','result + username','principal + outcome'],'Perhatikan makna nilai dan kamus sumber.|Check values and source definitions.',
'Apa yang perlu dipertahankan untuk audit pemetaan?|What helps audit the mapping?',['Log asli|Raw log','Tema|Theme','Grafik saja|Only a chart'])
module(9,'Jendela waktu|Time windows',soc,
'Aturan deteksi dapat mengelompokkan peristiwa berdasarkan akun dan rentang waktu. Definisikan awal dan akhir rentang dengan jelas agar peristiwa di perbatasan tidak dihitung dua kali.|Detection rules can group events by user and window. Define both boundaries to avoid counting the same event twice.',
'12:00 A\n12:02 B\n12:04 A\n12:05 A',
'Hitung event A sejak 12:00 termasuk sampai sebelum 12:05.|Count events for A from 12:00 inclusive to 12:05 exclusive.',['2','3','4'],'Saring akun sebelum menghitung.|Filter by account first.',
'Event 12:05 masuk ke mana?|Where does 12:05 belong?',['Jendela berikut|Next window','Jendela awal|First window','Keduanya|Both'])
module(9,'Menilai kualitas alert|Evaluating alerts',soc,
'Presisi mengukur bagian dari seluruh alert yang benar-benar relevan setelah ditinjau. Recall mengukur bagian seluruh kasus relevan yang terdeteksi. Hitung dengan penyebut yang berbeda.|Precision measures the fraction of alerts confirmed relevant. Recall measures the fraction of all relevant cases detected. Their denominators differ.',
'10 alerts reviewed\n8 confirmed\n2 benign\n2 relevant cases missed',
'Berapa presisi pada contoh?|What is precision?',['80%','20%','100%'],'Bagi jumlah benar dengan jumlah alert.|Divide confirmed alerts by all alerts.',
'Berapa kasus relevan termasuk yang terlewat?|How many relevant cases including misses?',['10','8','12'])

module(10,'Kunci dan hubungan|Keys and relationships',sql,'Tabel menyimpan baris dengan kolom yang bermakna tetap. Primary key mengidentifikasi satu baris secara unik. Foreign key menjaga agar rujukan ke tabel lain tetap sah.|Tables store rows with consistent column meanings. A primary key identifies one row. A foreign key enforces valid references to another table.',
'student(id, name): (7, Ana), (8, Ana)\nregistration(student_id, course_id): (8, 3)',
'Siapa yang mengambil kursus 3?|Who enrolled in course 3?',['8','7','7 + 8'],'Ikuti student_id, nama bisa sama.|Use student_id because names can repeat.','Apa kunci utama student?|Which is the student primary key?',['id','name','course_id'])
module(10,'Memilih baris|Filtering rows',sql,'SELECT menentukan kolom hasil dan WHERE menyaring baris. SQL memakai NULL untuk informasi yang tidak diketahui. Gunakan IS NULL ketika ingin mencari nilai yang belum diisi.|SELECT defines output columns and WHERE filters rows. SQL uses NULL for missing information. Use IS NULL to identify absent values.',
'grade: (7, 80), (8, NULL), (9, 72)\nSELECT id FROM grade WHERE score >= 75',
'ID mana yang muncul?|Which ID appears?',['7','8','9'],'Nilai tak diketahui tidak memenuhi kondisi benar.|An unknown comparison does not qualify as true.','Kondisi pencari nilai kosong?|Which condition finds missing scores?',['score IS NULL','score = NULL','score = 0'])
module(10,'Agregasi data|Aggregation',sql,'GROUP BY membagi baris berdasarkan nilai kolom. COUNT(*) menghitung baris, COUNT(kolom) menghitung nilai yang bukan NULL. Gunakan keduanya ketika memeriksa kelengkapan data.|GROUP BY collects rows by shared values. COUNT(*) counts rows while COUNT(column) ignores NULL values. Compare both to assess completeness.',
'A 80\nA NULL\nA 90\nB 75\nSELECT class, COUNT(score) FROM grade GROUP BY class',
'Berapa COUNT(score) untuk A?|What is COUNT(score) for A?',['2','3','4'],'Jangan hitung NULL.|Skip NULL.','Berapa COUNT(*) untuk A?|What is COUNT(*) for A?',['3','2','1'])
module(11,'Membaca respons|Reading responses',http,'API mendefinisikan aturan komunikasi antarprogram. HTTP menggunakan metode, alamat, header, status dan isi pesan untuk menyampaikan maksud serta hasil tindakan.|APIs define communication between programs. HTTP uses methods, addresses, headers, status codes and bodies to express intent and outcome.',
'GET /books/42 → 200\nGET /books/77 → 404\nGET /books → 200 []',
'Permintaan mana menghasilkan daftar kosong yang berhasil dibaca?|Which request returns an empty list successfully?',['GET /books','GET /books/77','GET /books/42'],'Perhatikan tanda kurung siku.|Look for square brackets.','Status untuk item yang tidak ditemukan?|Which status signals an item not found?',['404','201','500'])
module(11,'Membuat sumber daya|Creating resources',http,'Kontrak pembuatan data mencakup format masukan, penanganan kesalahan dan identitas data baru. Status 201 menyatakan sumber daya telah dibuat. Header Location dapat menunjukkan alamatnya.|A creation contract covers inputs, errors and the identity of a new resource. Status 201 means creation succeeded. Location can identify the new resource.',
'POST /books\n201 Created\nLocation: /books/91',
'Pilih operasi membaca item baru.|Choose the request to read the new item.',['GET /books/91','POST /books','DELETE /books/91'],'Gabungkan metode baca dengan Location.|Combine a read method with Location.','Apa arti 201?|What does 201 mean?',['Created','Unauthorized','Not found'])
const perms='https://www.gnu.org/software/coreutils/manual/html_node/Mode-Structure.html',logs='https://www.freedesktop.org/software/systemd/man/latest/journalctl.html',win='https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control',ev='https://learn.microsoft.com/en-us/windows/win32/wes/eventschema-eventtype-complextype'
module(12,'Izin berkas|File permissions',perms,'Linux membedakan pemilik, grup dan pengguna lain. Untuk berkas biasa, r memberi hak baca, w hak tulis dan x hak menjalankan. Tiga kelompok huruf diperiksa sesuai identitas pengguna.|Linux distinguishes owner, group and others. On regular files r permits reading, w writing and x execution. The applicable triplet depends on the user.',
'-rw-r-----  maya  team  report.txt',
'Apa izin anggota team selain maya dalam model dasar?|Which permission applies to another team member in this basic model?',['r--','rw-','---'],'Ambil tiga simbol tengah setelah tipe berkas.|Use the middle permission triplet.','Siapa pemilik berkas?|Who owns the file?',['maya','team','report.txt'])
module(12,'Jurnal layanan|Service journal',logs,'Pada sistem dengan systemd, jurnal mencatat pesan dari layanan. Nama unit dan waktu membantu memilih pesan yang relevan. Simpan konteks di sekitar kesalahan pertama.|On systems using systemd, the journal records service messages. Unit name and time help narrow results. Retain context around the first error.',
'10:04 print.service ready\n10:05 store.service paused\n10:07 store.service ready',
'Berapa menit antara kedua pesan store?|Minutes between the store messages?',['2','3','7'],'Bandingkan unit yang sama.|Compare the same unit.','Unit yang relevan untuk penyimpanan?|Relevant storage unit?',['store.service','print.service','ready'])
module(13,'Grup dan hak akses|Groups and access',win,'Windows dapat mengizinkan tindakan melalui keanggotaan grup. Hak efektif bergantung pada seluruh aturan akses yang berlaku termasuk pewarisan. Mulai dari daftar anggota lalu periksa aturan pada objek.|Windows can grant permissions through group membership. Effective access depends on all applicable rules including inheritance. Start with memberships then inspect object permissions.',
'Report readers: Ina, Rio\nEditors: Ina\nReport: Readers → read, Editors → edit',
'Siapa yang hanya membaca dalam contoh sederhana ini?|Who only reads in this simplified example?',['Rio','Ina','Ina + Rio'],'Cari anggota yang hanya ada dalam grup pertama.|Check membership in the first group only.','Siapa yang tergabung dalam dua grup?|Who is in both groups?',['Ina','Rio','Nobody'])
module(13,'Event Viewer',ev,'Event Viewer menampilkan catatan dari berbagai penyedia. Gunakan provider, waktu, komputer dan ID untuk menafsirkan sebuah peristiwa. Catat zona waktu ketika mengekspor bukti.|Event Viewer displays records from many providers. Interpret each event using its provider, time, computer and identifier. Record the time zone when exporting evidence.',
'09:00Z PC1 Provider-A 15\n09:01Z PC2 Provider-B 15\n09:02Z PC1 Provider-A 16',
'Berapa event PC1 dari Provider-A?|Count PC1 events from Provider-A.',['2','1','3'],'Cocokkan perangkat serta penyedia.|Match host and provider.','Apakah ID sama selalu bermakna sama lintas provider?|Do identical IDs always mean the same across providers?',['Tidak|No','Ya|Yes','Pasti|Always'])
module(14,'Memilih isi commit|Choosing commit contents',git,'Git memisahkan direktori kerja, staging area dan riwayat commit. git add menyalin versi berkas saat itu ke staging. Simpan pekerjaan yang saling berkaitan dalam satu commit yang mudah ditinjau.|Git separates working tree, index and commit history. git add stages the current file version. Group related work into a reviewable commit.',
'notes.md: A\ngit add notes.md\nnotes.md: B\ngit diff --staged',
'Versi mana akan dicatat oleh git commit biasa?|Which version will a plain git commit record?',['A','B','A+B'],'Perhatikan kapan add dijalankan.|Look at when add ran.','Perintah meninjau staging?|Which command reviews staged content?',['git diff --staged','git status --short','git log'])
module(14,'Kolaborasi melalui branch|Branch collaboration',git,'Branch menandai satu garis pengembangan. Push memperbarui referensi di remote. Pull request memberi ruang untuk meninjau selisih perubahan sebelum digabungkan oleh pengelola.|Branches identify lines of development. Push updates references on a remote. A pull request invites review of changes before a maintainer integrates them.',
'git switch -c docs/intro\ngit add README.md\ngit commit -m "Describe installation"\ngit push -u origin docs/intro',
'Pilih branch sumber pull request.|Choose the pull request source branch.',['docs/intro','main','origin'],'Cari nama setelah switch -c.|Read the name after switch -c.','Apakah push ini menggabungkan perubahan ke main?|Does this push merge into main?',['Tidak|No','Ya|Yes','Selalu|Always'])
window.careers=[
 ['frontend','Frontend Developer','globe',[0,14,1,11,4],'Buat katalog yang bisa dicari dengan keyboard, lengkap dengan tampilan kosong dan gagal memuat.|Build a keyboard-searchable catalog with empty and error states.'],
 ['backend','Backend Developer','terminal',[0,14,8,11,10,5,4],'Rancang layanan peminjaman buku dengan batas transaksi dan akses per pengguna.|Design a lending service with transaction boundaries and per-user access.'],
 ['fullstack','Full Stack Developer','code',[0,14,1,8,11,10,5,4],'Hubungkan halaman pemesanan ke layanan yang mencegah pemesanan ganda.|Connect a reservation UI to a service that prevents duplicate bookings.'],
 ['mobile','Mobile Developer','phone',[0,14,2,11,10,4],'Bangun pencatat kebiasaan yang mempertahankan data saat layar berputar.|Build a habit tracker that preserves state through rotation.'],
 ['desktop','Desktop Developer','monitor',[0,14,3,10,4],'Buat alat inventaris yang tetap dapat dipakai saat offline.|Build an inventory tool that works offline.'],
 ['soc','SOC Analyst','pulse',[8,12,13,5,9,6],'Korelasikan catatan dua perangkat dan tulis laporan serah terima shift.|Correlate two hosts and prepare a shift handover.'],
 ['white-hat','Ethical Hacker','shield',[8,12,13,5,11,7],'Buat matriks izin, rekomendasi perbaikan dan laporan privat untuk kasus simulasi.|Prepare a permission matrix, fixes and a private report for a simulated case.'],
 ['engineer','Software Engineer','branch',[0,14,4,8,10,11,5],'Rancang fitur antrean dari kebutuhan pengguna hingga rencana rilis dan pemulihan.|Design a queue feature from user requirements to rollout and rollback.']
]
})(window.tracks)


// Extend the ordinary course collection, without remapping existing progress IDs.
(function(tracks,careers,courses){
 const summaries=[
  ['terminal','Telusuri cara komputer menyimpan data dan menjalankan algoritma.','Explore data representation and algorithms.'],
  ['branch','Kelola perubahan, konflik dan peninjauan kode di GitHub.','Manage changes, merge conflicts and code reviews.'],
  ['terminal','Olah data, buat fungsi dan tangani kesalahan dengan Python.','Process data, write functions and handle errors in Python.'],
  ['code','Pelajari fungsi, array, modul dan proses asinkron di JavaScript.','Explore functions, arrays, modules and asynchronous JavaScript.'],
  ['globe','Ikuti permintaan web dari DNS hingga browser merender halaman.','Trace requests from DNS to browser rendering.'],
  ['globe','Bangun halaman responsif yang dapat digunakan dengan keyboard.','Build responsive pages accessible by keyboard.'],
  ['shield','Kenali risiko, etika dan perlindungan aset digital.','Identify risks, ethics and safeguards for digital assets.'],
  ['globe','Pahami lapisan jaringan, subnet, routing dan protokol aplikasi.','Understand network layers, subnetting, routing and protocols.'],
  ['terminal','Kelola berkas, izin, layanan dan skrip di Linux.','Work with files, permissions, services and shell scripts.'],
  ['code','Rancang komponen dan kelola state dengan React.','Build components and manage state with React.'],
  ['code','Susun rute dan hubungkan komponen server dan client.','Build routes and connect server and client components.'],
  ['pulse','Dari pengumpulan log hingga investigasi alert di SIEM.','From log ingestion to SIEM alert triage.'],
  ['shield','Tinjau kontrol akses dan mitigasi pada aplikasi latihan.','Review access controls and mitigations in a training app.'],
  ['phone','Buat antarmuka Android deklaratif dan uji interaksinya.','Build declarative Android UIs and test interactions.'],
  ['phone','Susun widget, navigasi dan permintaan data dengan Dart.','Build widgets, navigation and data requests in Dart.']
 ]
 const plain=s=>s.replace(/[*\x60]/g,'').replaceAll('|','／')
 tracks[8].display='Networking Fundamentals · DNS & HTTP'
 for(const c of courses){
  const [icon,id,en]=summaries[c.number-15]
  const project=plain(c.project)
  tracks[c.number]={
   id:c.number,course:c,name:c.name,display:c.number===22?c.name+' · IP & Subnetting':c.name,
   color:tracks[[0,14,0,1,1,1,5,8,12,1,4,9,7,2,2][c.number-15]].color,icon,
   desc:id+'|'+en,project,
   brief:'Catat rancangan, contoh masukan, hasil dan satu kasus yang gagal.|Record your design, sample input, result and a failure case.',
   review:'Bandingkan hasil dengan tujuan proyek. Sertakan langkah reproduksi, bukti pengujian dan satu perbaikan.|Compare the result to the project goal. Include reproduction steps, test evidence and one improvement.',
   lessons:c.modules.map((m,index)=>({
    id:c.number+'-'+index,index,track:c.number,module:m,source:c.source,
    title:plain(m.title)+'|'+plain(m.titleEn),hint:plain(m.note)+'|'+plain(m.noteEn)
   }))
  }
 }
 const paths={
  frontend:[15,0,14,16,19,1,20,18,11,24,25,4],
  backend:[15,0,14,16,17,18,8,22,19,11,10,12,23,21,5,4],
  fullstack:[15,0,14,16,19,1,20,18,24,25,8,22,11,10,12,23,21,5,4],
  mobile:[15,0,14,16,2,28,29,11,10,4],
  desktop:[15,0,14,16,17,12,23,3,10,4],
  soc:[8,15,22,12,23,13,21,5,14,16,17,9,26,6],
  'white-hat':[8,15,22,12,23,13,21,5,19,20,11,14,16,27,7],
  engineer:[15,0,14,16,17,18,4,8,22,19,10,11,12,23,21,5]
 }
 for(const career of careers)career[3]=paths[career[0]]
})(window.tracks,window.careers,window.studyCourses)

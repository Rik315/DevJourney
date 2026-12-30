// Shared by the browser checks, module API and credential re-grading.
// Keep identifiers intact. Alternatives apply to short text, never source code or option IDs.
export function matches(input,key,context=''){
 if(typeof input!=='string'||typeof key!=='string'||input.length>240)return false
 const clean=s=>s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ')
 const text=clean(input)
 if(!text)return false
 const aliases={
  i:['integrity','integritas'],c:['confidentiality','kerahasiaan'],
  recover:['pemulihan','pulihkan','memulihkan','recovery'],
  residual:['sisa','risiko sisa','residual risk','risiko residual'],
  vulnerability:['kerentanan','celah keamanan','kelemahan'],
  network:['jaringan','lapisan jaringan','network layer'],
  gateway:['gerbang','gerbang jaringan','default gateway','gerbang bawaan'],
  'fail-closed':['fail closed','gagal tertutup','tolak saat gagal','menolak akses saat gagal'],
  false:['salah','keliru','palsu'],true:['benar'],empty:['kosong','daftar kosong'],
  guest:['tamu'],server:['peladen','sisi server','server side'],client:['klien','sisi klien','client component','komponen klien'],
  agent:['agen'],index:['indeks','staging area','area staging','area persiapan'],
  rotate:['rotasi','cabut','revoke','rotasi kunci'],stop:['hentikan','berhenti'],
  deny:['tolak','reject','ditolak','refuse'],sorted:['terurut','diurutkan','sudah terurut'],
  'belah ketupat':['belahketupat','rhombus'],no:['tidak','tidak perlu'],yes:['ya','iya'],
  str:['string','teks'],dict:['dictionary','kamus'],column:['kolom'],grid:['kisi','css grid'],
  '0':['nol','zero'], '1':['satu','one'], '2':['dua','two'], '3':['tiga','three'],
  '4':['empat','four'], '5':['lima','five'], '6':['enam','six'], '7':['tujuh','seven'],
  '8':['delapan','eight'], '9':['sembilan','nine'], '10':['sepuluh','ten'],
  udf:['unidirectional data flow','aliran data satu arah'],utc:['coordinated universal time','waktu universal terkoordinasi'],
  dhcp:['dynamic host configuration protocol'],kql:['kusto query language'],
  key:['kunci'],button:['tombol','<button>'],location:['lokasi'],ram:['random access memory'],
  none:['tidak ada'],add:['git add'],push:['git push'],status:['git status','systemctl status'],
  tcp:['transmission control protocol'],tls:['transport layer security'],
  '@composable':['composable'], 'use client':["'use client'",'"use client"'],
  '00101010 0x2a':['00101010 2a']
 }
 return key.split('~').some(raw=>{
  const k=clean(raw)
  if(text===k)return true
  if(k==='a'&&['1-0','MOD-WEB-102-M01'].includes(context))return ['<a>','anchor','tautan'].includes(text)
  if(k==='status')return text===(context.includes('SYS')?'systemctl status':'git status')
  return Object.hasOwn(aliases,k)&&aliases[k].includes(text)
 })
}

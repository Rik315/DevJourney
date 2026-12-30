'use client'
import {useEffect,useState,type FormEvent} from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {createClient} from '@supabase/supabase-js'
import catalog from '../../curriculum/catalog.mjs'
import './academy.css'

type Question={id:string,prompt:string,options:string[],en?:string}
type Report={score:number,passed:boolean,feedback:{id:string,correct:boolean,why?:string}[]}
type RecordSet=Record<string,Record<string,string>>
type Progress={read:string[],records:RecordSet,notes:Record<string,string>,name?:string,earned?:string}
const fresh=():Progress=>({read:[],records:{},notes:{}})
const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const cloud=typeof window!=='undefined'&&url&&key?createClient(url,key):null
const routes:Record<string,string[]>={
 'Frontend Developer':['CS-101','GIT-101','PRG-102','WEB-101','WEB-102','WEB-203','WEB-301'],
 'Backend Developer':['CS-101','GIT-101','PRG-101','PRG-102','NET-101','WEB-101','SYS-101','CYB-101'],
 'Full Stack Developer':['CS-101','GIT-101','PRG-102','WEB-101','WEB-102','WEB-203','WEB-301','NET-101','SYS-101','CYB-101'],
 'Mobile Developer':['CS-101','GIT-101','MOB-301','MOB-202'],
 'Desktop Developer':['CS-101','GIT-101','PRG-101','SYS-101'],
 'Software Engineer':['CS-101','GIT-101','PRG-101','PRG-102','WEB-101','NET-101','SYS-101','CYB-101'],
 'SOC Analyst':['CS-101','NET-101','SYS-101','CYB-101','GIT-101','PRG-101','SOC-203'],
 'Ethical Hacker':['CS-101','NET-101','SYS-101','CYB-101','WEB-101','WEB-102','GIT-101','EH-202']
}
const courseUrl=(id:string)=>'/academy/'+id
function Markdown({text}:{text:string}){
 return <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{
  a:({href,children})=>href?.startsWith('https://')?<a href={href} target="_blank" rel="noreferrer">{children}</a>:<span>{children}</span>,
  img:()=>null,
  table:({children})=><div className="academy-table"><table>{children}</table></div>
 }}>{text}</ReactMarkdown>
}
function Simulation({id,en}:{id:string,en:boolean}){
 const [n,setN]=useState(42),[step,setStep]=useState(0),[a,setA]=useState(false),[b,setB]=useState(false)
 const T=(x:string,y:string)=>en?y:x
 if(id==='MOD-CS-101-M01')return <section className="focus"><h3>{T('Siklus CPU','CPU cycle')}</h3><div className="sim-steps">{['Fetch','Decode','Execute','Writeback'].map((x,i)=><button key={x} className={step===i?'primary':'soft'} onClick={()=>setStep(i)}>{x}</button>)}</div><p>{[T('PC menunjuk instruksi ADD.','PC points to ADD.'),T('Unit kontrol membaca operasi dan operand.','Control unit interprets the opcode and operands.'),T('ALU menjumlahkan 5 dan 3.','ALU adds 5 and 3.'),T('Register tujuan menyimpan 8.','Destination register stores 8.')][step]}</p><h3>{T('Konversi satu byte','One-byte conversion')}</h3><div className="bits">{Array.from({length:8},(_,i)=>{const bit=7-i,v=(n>>bit)&1;return <button className={v?'primary':'soft'} key={bit} aria-label={'Bit '+bit} aria-pressed={!!v} onClick={()=>setN(n^(1<<bit))}><small>{2**bit}</small>{v}</button>})}</div><p><code>{n.toString(2).padStart(8,'0')}</code>　=　{n}　=　0x{n.toString(16).toUpperCase().padStart(2,'0')}</p></section>
 if(id==='MOD-CS-101-M03')return <section className="focus"><h3>Boolean</h3><button className="soft" onClick={()=>setA(!a)}>A = {String(a)}</button> <button className="soft" onClick={()=>setB(!b)}>B = {String(b)}</button><pre>AND = {String(a&&b)}{'\n'}OR = {String(a||b)}{'\n'}NOT A = {String(!a)}</pre></section>
 if(id==='MOD-NET-101-M02')return <section className="focus"><h3>IPv4 CIDR</h3><label>/ {Math.max(24,Math.min(30,n))}<input type="range" min={24} max={30} value={Math.max(24,Math.min(30,n))} onChange={e=>setN(+e.target.value)}/></label><p>{T('Host konvensional','Conventional hosts')} = {2**(32-Math.max(24,Math.min(30,n)))-2}</p></section>
 if(id==='MOD-CS-101-M04'||id==='MOD-SOC-203-M04')return <section className="focus"><h3>{id.includes('SOC')?'Alert precision':'Algorithm growth'}</h3><label>{id.includes('SOC')?'Relevant alerts / 100':'n'}<input type="range" min={1} max={100} value={n} onChange={e=>setN(+e.target.value)}/></label><pre>{id.includes('SOC')?n+'%':('n = '+n+'\nlog₂(n) ≈ '+Math.log2(n).toFixed(2)+'\nn² = '+n*n)}</pre></section>
 return null
}
function Questions({questions,en,initial,onSubmit,busy}:{questions:Question[],en:boolean,initial:Record<string,string>,onSubmit:(a:Record<string,string>)=>void,busy:boolean}){
 const [values,setValues]=useState(initial)
 return <form className="academy-questions" onSubmit={e=>{e.preventDefault();onSubmit(values)}}>
 {questions.map((q,i)=><fieldset key={q.id}><legend>{i+1}. <Markdown text={en&&q.en?q.en:q.prompt}/></legend>{q.options.length?q.options.map((x,j)=>{const v='ABCD'[j];return <label className="answer" key={v}><input required type="radio" name={q.id} value={v} checked={values[q.id]===v} onChange={()=>setValues({...values,[q.id]:v})}/><span><Markdown text={x}/></span></label>}):<input required aria-label={'Answer '+(i+1)} maxLength={240} value={values[q.id]||''} onChange={e=>setValues({...values,[q.id]:e.target.value})}/>}</fieldset>)}
 <button className="primary" disabled={busy}>{busy?'…':en?'Submit answers':'Periksa jawaban'}</button></form>
}
export default function Academy({slug}:{slug:string[]}){
 const c=catalog.find(x=>x.id===slug[0])
 const m=c?.modules.find(x=>x.id===slug[1])
 const final=slug[1]==='final',certificate=slug[1]==='certificate'
 const [en,setEn]=useState(false),[light,setLight]=useState(false),[ready,setReady]=useState(false),[scope,setScope]=useState('guest'),[p,setP]=useState<Progress>(fresh),[report,setReport]=useState<Report|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[search,setSearch]=useState(''),[career,setCareer]=useState(''),[registered,setRegistered]=useState<any>(null),[qr,setQr]=useState('')
 const T=(x:string,y:string)=>en?y:x
 const storage='dj:v21:'+scope+':'+(c?.id||'catalog')
 useEffect(()=>{try{const pref=JSON.parse(localStorage.getItem('dj:ui')||'{}');setEn(pref.lang==='en');setLight(!!pref.light)}catch{};let alive=true;(async()=>{try{const u=await cloud?.auth.getUser();if(alive&&u?.data.user)setScope(u.data.user.id)}catch{}finally{if(alive)setReady(true)}})();return()=>{alive=false}},[])
 useEffect(()=>{document.documentElement.className=light?'light':'';document.documentElement.lang=en?'en':'id'},[light,en])
 useEffect(()=>{if(!ready)return;try{setP({...fresh(),...JSON.parse(localStorage.getItem(storage)||'{}')})}catch{setP(fresh())}setReport(null)},[storage,ready])
 function save(next:Progress){setP(next);try{localStorage.setItem(storage,JSON.stringify(next))}catch{setError(T('Penyimpanan lokal gagal.','Local storage failed.'))}}
 function pref(nextEn:boolean,nextLight:boolean){setEn(nextEn);setLight(nextLight);try{localStorage.setItem('dj:ui',JSON.stringify({...JSON.parse(localStorage.getItem('dj:ui')||'{}'),lang:nextEn?'en':'id',light:nextLight}))}catch{}}
 const completed=c?.modules.filter(m=>p.records[m.id]).length||0
 async function submit(section:string,answers:Record<string,string>){
  if(!c||!ready)return
  setBusy(true);setError('');setReport(null)
  try{const r=await fetch('/api/academy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({course:c.id,section,answers})});if(!r.ok)throw Error();const result:Report=await r.json();setReport(result);if(result.passed)save({...p,records:{...p.records,[section]:answers},...(section==='final'?{earned:p.earned||new Date().toISOString().slice(0,10)}:{})})}
  catch{setError(T('Penilaian tidak tersedia. Coba lagi.','Grading unavailable. Try again.'))}finally{setBusy(false)}
 }
 async function registry(issue=false){
  if(!c||!cloud)return
  setBusy(true);setError('')
  try{
   const token=(await cloud.auth.getSession()).data.session?.access_token
   if(!token)throw Error()
   const headers={Authorization:'Bearer '+token}
   if(issue){if(!p.name?.trim()||!p.earned)return;const r=await fetch('/api/awards',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({course:c.number,name:p.name,records:p.records,consent:true})});if(!r.ok)throw Error()}
   const r=await fetch('/api/awards',{headers});if(!r.ok)throw Error()
   const item=(await r.json()).find((x:any)=>x.course===c.number&&!x.revoked)
   if(item){setRegistered(item);if(item.verifyUrl)setQr(await (await import('qrcode')).toDataURL(item.verifyUrl,{width:256,margin:4}))}
  }catch{setError(T('Registri belum tersedia atau bukti belum diterima.','Registry unavailable or evidence rejected.'))}finally{setBusy(false)}
 }
 useEffect(()=>{if(ready&&certificate&&scope!=='guest')void registry()},[ready,certificate,scope])
 return <><header><div className="wrap bar academy-bar"><a className="brand" href="/"><img src="/mark.svg" width="36" height="36" alt=""/>Dev<span>Journey</span></a><nav><a href="/academy">Learning Center</a><a href="/paths">{T('Kursus v2','Original courses')}</a><a href="/dashboard">{T('Dasbor','Dashboard')}</a></nav><div className="actions"><button className="plain" onClick={()=>pref(!en,light)}>{en?'EN':'ID'}</button><button className="plain" aria-label="Theme" onClick={()=>pref(en,!light)}>{light?'☾':'☀'}</button></div></div></header>
 <main className="wrap inner academy">
 {!ready?<p role="status">{T("Memuat progres…","Loading progress…")}</p>:!c?<><div className="title"><small>DEVJOURNEY / LEARNING CENTER</small><h1>{T('Kurikulum 2.1','Curriculum 2.1')}</h1><p>{T('Pelajari kursus berdasarkan tujuan karier. Materi hasil riset dikembangkan bertahap; kursus lama tetap tersedia.','Explore courses by career goal. Research-based drafts are being expanded; original courses remain available.')}</p></div>
 <div className="panel"><h3>Career roadmap</h3><div className="academy-filters">{Object.keys(routes).map(r=><button className={career===r?'primary':'soft'} key={r} onClick={()=>setCareer(career===r?'':r)}>{r}</button>)}</div>{career&&<p>{T('Urutan kursus yang tersedia. Kompetensi tambahan tetap tersedia pada katalog v2; jalur ini belum mencakup seluruh blueprint 62 kursus.','Order of available courses. Additional topics remain in v2; this is not the full 62-course blueprint.')} <a className="accent" href="/careers">{T('Lihat roadmap lama','Original roadmaps')}</a></p>}</div>
 <label>{T('Cari kursus','Search courses')}<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Python, SIEM, React…"/></label>
 <div className="grid tracks">{(career?routes[career].map(x=>catalog.find(c=>c.id==='CRS-'+x)!):catalog).filter(c=>c.name.toLowerCase().includes(search.toLowerCase())).map((c,i)=><a className="panel card" key={c.id} href={courseUrl(c.id)}><small>{career?i+1+' · ':''}{c.id}</small><h3>{c.name}</h3><p>{c.modules.length} {T('modul','modules')} · {c.modules.reduce((a,m)=>a+m.lessons.length,0)} lessons</p><span className="tag">{c.id==='CRS-CS-101'?T('Kursus percontohan','Pilot course'):T('Draft diperluas','Expanded draft')}</span></a>)}</div></>:<>
 <a className="accent" href="/academy">← Learning Center</a><div className="title"><small>{c.id}</small><h1>{c.name}</h1><p>{completed}/{c.modules.length} {T('modul lulus','modules passed')} · {scope==='guest'?T('Progres perangkat ini','Device progress'):T('Progres lokal akun','Account-local progress')}</p><progress value={completed} max={c.modules.length}/></div>
 {en&&<p className="focus">English navigation and module notes are available. Original Indonesian research material, questions and some explanations remain in Indonesian.</p>}
 <div className="academy-layout"><aside className="panel academy-side"><h3>{T('Isi kursus','Course contents')}</h3>{c.modules.map((x,i)=><a className={'academy-module '+(m?.id===x.id?'selected':'')} key={x.id} href={courseUrl(c.id)+'/'+x.id}><span>{p.records[x.id]?'✓':String(i+1).padStart(2,'0')}</span><div>{en?x.titleEn:x.title}<small>{x.lessons.length} lessons</small></div></a>)}<a className="academy-module" href={courseUrl(c.id)+'/final'}>Final examination {p.records.final?'✓':''}</a><a className="academy-module" href={courseUrl(c.id)+'/certificate'}>{T('Sertifikat','Certificate')}</a></aside>
 <article className="panel prose academy-article">
 {!m&&!final&&!certificate?<><h2>{T('Apa yang akan dipelajari?','What will you learn?')}</h2><p>{en?c.introEn:c.intro}</p><h3>{T('Proyek akhir yang disarankan','Suggested capstone project (Indonesian)')}</h3><p>{c.project}</p><h3>{T('Alur pembelajaran','Learning sequence')}</h3><p>{T('Setiap modul berisi lesson, cek pemahaman, praktik dan evaluasi. Selesaikan seluruh modul sebelum ujian akhir.','Each module includes lessons, a knowledge check, hands-on practice and assessment. Finish all modules before the final examination.')}</p><h3>{T('Prasyarat yang disarankan','Recommended prerequisites')}</h3>{c.prerequisites.length?c.prerequisites.map(x=><p key={x}><a className="accent" href={courseUrl(x)}>{catalog.find(k=>k.id===x)?.name}</a></p>):<p>{T('Tidak ada','None')}</p>}<p>{T('8–15 menit untuk latihan singkat; durasi studi sebenarnya bergantung pada praktik. Estimasi penuh dokumen sumber belum divalidasi.','Short exercises take around 8–15 minutes; actual study time depends on practice. Full source duration estimates are unverified.')}</p><a className="primary" href={courseUrl(c.id)+'/'+(c.modules.find(x=>!p.records[x.id])||c.modules[0]).id}>{T('Lanjut belajar','Continue learning')}</a></>:null}
 {m&&<><h2>{en?m.titleEn:m.title}</h2><p className="lead">{en?m.noteEn:m.note}</p><div className="academy-toc">{m.lessons.map((l,i)=><a className="soft" key={l.id} href={'#'+l.id}>{i+1}. {l.title}</a>)}</div>
 {m.lessons.map(l=><section key={l.id} id={l.id} className="academy-lesson"><small>{l.id}</small><h2>{l.title}</h2><Markdown text={l.body}/><label className="answer"><input type="checkbox" checked={p.read.includes(l.id)} onChange={e=>save({...p,read:e.target.checked?[...p.read,l.id]:p.read.filter(x=>x!==l.id)})}/>{T('Saya selesai membaca lesson ini','Mark lesson as read')}</label></section>)}
 {'worked' in m&&Array.isArray(m.worked)&&m.worked.map((w:any,i:number)=><section className="focus" key={i}><h3>{T('Contoh terurai','Worked example')} · {en?w.titleEn:w.title}</h3><Markdown text={en?w.bodyEn:w.body}/><a className="accent" href={w.source} target="_blank" rel="noreferrer">{T('Referensi','Reference')}</a></section>)}<Simulation key={m.id} id={m.id} en={en}/><h3>Hands-on lab</h3>{m.lab&&<Markdown text={m.lab}/>}<p>{T('Kerjakan latihan praktik berikut. Untuk tugas kode gunakan Playground atau lingkungan lokal sesuai instruksi; penilaian di bawah memeriksa jawaban terstruktur.','Complete the practical exercise below. Use the playground or local environment for coding tasks; assessment checks structured responses.')} <a className="accent" href="/playground">Playground</a></p>
 <label>{T('Jurnal praktik & catatan','Practice journal and notes')}<textarea rows={4} value={p.notes[m.id]||''} onChange={e=>save({...p,notes:{...p.notes,[m.id]:e.target.value}})}/></label>
 <h3>{T('Cek pemahaman, lab dan kuis modul','Knowledge check, lab and module quiz')}</h3>{m.lessons.every(l=>p.read.includes(l.id))?<Questions key={m.id+JSON.stringify(p.records[m.id]||{})} questions={[m.check,m.exercise,...m.quiz]} en={en} initial={p.records[m.id]||{}} busy={busy} onSubmit={a=>submit(m.id,a)}/>:<p>{T('Tandai semua lesson telah dibaca untuk membuka evaluasi.','Mark all lessons as read to unlock the assessment.')}</p>}
 {p.records[m.id]&&<a className="primary" href={courseUrl(c.id)+'/'+(c.modules.find(x=>!p.records[x.id])?.id||'final')}>{T('Lanjut','Continue')} →</a>}</>}
 {final&&<><h2>Final examination</h2><p>{c.final.length} {T('soal','questions')} · {T('Ambang lulus','Pass mark')} {c.pass}%</p>{completed===c.modules.length?<Questions questions={c.final} en={en} key={"final"+JSON.stringify(p.records.final||{})} initial={p.records.final||{}} busy={busy} onSubmit={a=>submit('final',a)}/>:<p>{T('Selesaikan semua modul terlebih dahulu.','Complete all modules first.')}</p>}{p.earned&&<a className="primary" href={courseUrl(c.id)+'/certificate'}>{T('Buka sertifikat','Open certificate')}</a>}</>}
 {certificate&&<><h2>{T('Sertifikat kursus','Course certificate')}</h2>{p.earned||registered?<><label>{T('Nama peserta','Learner name')}<input maxLength={42} value={p.name||''} onChange={e=>save({...p,name:e.target.value})}/></label><div className="cert"><div className="row spread"><b>DevJourney</b><b>hemzstudio</b></div><div className="certTitle">Certificate of Completion</div><div>Awarded to</div><strong>{registered?.who||p.name||T('Nama peserta','Learner name')}</strong><div>For completing</div><b>{c.name}</b><hr/><div>{registered?.key||'LOCAL · '+c.id} · {registered?.date||p.earned}</div>{qr&&<img src={qr} alt="Verification QR"/>}</div><p>{registered?T('Terdaftar · sertifikat belajar mandiri','Registered · self-study certificate'):T('Catatan lokal, belum terdaftar. Tidak memiliki QR publik.','Local record, unregistered. No public QR.')}</p><button className="primary" onClick={()=>window.print()}>{T('Cetak PDF','Print PDF')}</button>{registered?.verifyUrl&&<a className="soft" href={registered.verifyUrl}>{T('Verifikasi','Verify')}</a>}{!registered&&scope!=='guest'&&<form onSubmit={(e:FormEvent)=>{e.preventDefault();void registry(true)}}><label className="answer"><input type="checkbox" required/>{T('Saya setuju nama dan detail sertifikat dapat diperiksa publik melalui tautan.','I consent to public verification of my name and credential details via the link.')}</label><button className="soft" disabled={busy||!p.name?.trim()}>{T('Terbitkan melalui registri','Issue through registry')}</button></form>}</>:<p>{T('Lulus semua modul dan ujian akhir untuk mendapatkan sertifikat.','Pass all modules and the final before earning the certificate.')}</p>}</>}
 {report&&<section className="focus" aria-live="polite"><h3>{report.score}% · {report.passed?T('Lulus','Passed'):T('Coba lagi','Try again')}</h3>{report.feedback.map((f,i)=><p key={f.id}>{i+1}. {f.correct?'✓':'↻'} {f.why}</p>)}</section>}
 {error&&<p role="alert">{error}</p>}
 <hr/><a href={c.source} target="_blank" rel="noreferrer">{T('Referensi utama','Primary reference')} ↗</a><p><small>{T('Materi draft v2.1 · Uji dan tinjauan pengajar lanjutan masih diperlukan.','Draft v2.1 · further testing and educator review required.')}</small></p>
 </article></div></>}
 </main><footer><div className="wrap">DevJourney · hemzstudio <a href="/feedback">{T('Kritik & saran','Feedback')}</a></div></footer></>
}

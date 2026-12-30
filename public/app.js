window.mountJourney = function mountJourney(root,cloud,makeQR){
 const {tracks,engine,art}=window,{blank,stats,finish,escape:E,today}=engine,{icon:I}=art
 const lessons=tracks.flatMap(t=>t.lessons),find=id=>lessons.find(l=>l.id===id)
 const local=!makeQR
 const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('dj:'+key))??def}catch{return def}}
 let volatile=false
 const write=(key,val)=>{try{localStorage.setItem('dj:'+key,JSON.stringify(val))}catch{volatile=true}}
 let pref=read('ui',{lang:'id',light:false,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches}),user=null
 const T=(id,en)=>pref.lang==='id'?id:en??String(id).split('|')[1]??id
 const L=x=>T(...x.split('|'))
 let key='guest',p={...blank(),...read(key,{})},queue=Promise.resolve(),closed=false
 let route='',page='',id='',current,toastTimer,scene='',filter='all',pending='',playMode='js',stage=0
 const $=s=>root.querySelector(s)
 const show=(msg)=>{const el=$('#notice');if(!el)return;el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4200)}
 const save=()=>{
   write(key,p)
   if(user){
     const data={id:user.id,state:JSON.parse(JSON.stringify(p))}
     queue=queue.then(async()=>{
       const {error}=await cloud.from('journeys').upsert(data)
       if(error)show(T('Sinkronisasi gagal. Salinan tersimpan lokal.','Sync failed. Saved locally.'))
     }).catch(()=>show('Sync error'))
   }
 }
 const address=path=>local?'#/'+path:'/'+path
 function go(path=''){
   if(local){if(location.hash!==address(path)){location.hash=address(path);return}}
   else history.pushState({},'',address(path))
   navigate()
 }
 function navigate(){
   route=(local?location.hash.slice(1):location.pathname).replace(/^\/|\/$/g,'')
   ;[page,id]=route.split('/')
   current=find(id)
   stage=0;filter='all';pending=''
   if(page==='learn'&&current){p.last=id;p.focus=current.track;save()}
   render();window.scrollTo(0,0)
 }
 const brand=()=>`<a class="brand" href="${address('')}"><img width="36" height="36" src="${local?'public/':'/'}mark.svg" alt="">Dev<span>Journey</span></a>`
 const link=(path,label,cls='')=>`<a class="${cls}" href="${address(path)}">${label}</a>`
 const btn=(action,label,cls='soft',title='')=>`<button type="button" data-do="${action}" class="${cls}" ${title?`aria-label="${title}" title="${title}"`:''}>${label}</button>`
 const title=(k,h,desc='')=>`<div class="title"><small>${k}</small><h1>${h}</h1>${desc?`<p>${desc}</p>`:''}</div>`
 const tags=(icon,label)=>`<span class="tag">${I(icon,17)}${label}</span>`
 const navLinks=()=>[['',T('Beranda','Home')],['paths',T('Jalur Belajar','Learning Paths')],['playground','Playground'],['certificates',T('Sertifikat','Certificates')],['feedback',T('Kritik & Saran','Feedback')]].map(([url,name])=>link(url,name,page===url?'active':'')).join('')
 function header(){
   return `<header><div class="wrap bar">${brand()}<nav>${navLinks()}</nav><div class="actions">${btn('lang',I('globe',17)+pref.lang.toUpperCase(),'plain','ID / EN')}${btn('theme',I(pref.light?'moon':'sun'),'plain',T('Ganti tema','Switch theme'))}${link(p.name?'dashboard':'login',p.name?I('user',17)+T('Dasbor','Dashboard'):T('Masuk','Sign in')+I('up',16),'outline account')}${btn('menu',I('menu'),'plain menu','Menu')}</div></div><nav id="drawer" hidden>${navLinks()}</nav></header>`
 }
 const footer=()=>`<footer><div class="wrap">${brand()}<span>by hemzstudio</span>${link('about',T('Tentang','About'))}${link('feedback',T('Kritik & Saran','Feedback'))}${link('settings',T('Pengaturan','Settings'))}${btn('motion',I(pref.quiet?'play':'pause',16)+T('Animasi','Motion'),'plain')}</div></footer>`
 function render(stay=false){
   document.documentElement.lang=pref.lang
   document.documentElement.className=(pref.light?'light ':'')+(pref.quiet?'quiet ':'')+'skin'+p.skin
   const oldY=scrollY
   let view=Object.hasOwn(views,page)?views[page]:missing
   root.innerHTML=header()+(page?`<main class="wrap inner">${view()}</main>`:home())+footer()+'<div id="notice" role="status" hidden></div><dialog id="dialog"></dialog>'
   if(stay)window.scrollTo(0,oldY)
   if(page==='certificate'&&current&&p.done[id])qr()
   
   if(volatile)show(T('Penyimpanan tidak tersedia. Progres hanya untuk sesi ini.','Storage unavailable. Progress lasts for this session.'))
 }
 function missing(){return title('404',T('Halaman tidak ditemukan','Page not found'))+link('',T('Beranda','Home'),'primary')}
 function home(){
 scene ||= art.scene()
 const pins=[[393,430,0],[677,356,1],[535,254,6]]
 return `<main><section class="hero"><div class="wrap stage">
 <div class="terrain">${scene}${pins.map(([x,y,i],j)=>`<a class="pin p${j}" href="${address('path/'+i)}" style="left:${x/9.2}%;top:${y/6.7}%;--a:${tracks[i].color}" aria-label="${tracks[i].name}">${I(tracks[i].icon,23)}<span>${tracks[i].name}</span></a>`).join('')}</div>
 <div class="pitch">
 <small class="eyebrow"><i></i>${T('PLATFORM BELAJAR INTERAKTIF','INTERACTIVE LEARNING PLATFORM')}</small>
 <h1>${T('Belajar coding.','Learn to code.')}<br><em>${T('Naik level.','Level up.')}</em></h1>
 <p>${T('Dari baris kode pertama hingga proyek nyata. Pilih jalurmu, taklukkan lab, dan raih sertifikat di setiap langkah.','From your first line of code to real projects. Choose a path, solve hands-on labs and earn a certificate at every step.')}</p>
 <div class="row">${link(p.name?'dashboard':'onboarding',T(p.name?'Lanjut Belajar':'Mulai Belajar',p.name?'Continue':'Start Learning')+I('arrow'),'primary')}${btn('demo',I('play',17)+T('Coba Demo','Try Demo'),'glass')}</div>
 <div class="facts">${tags('map',T('8 jalur','8 paths'))}${tags('lab',T('24 lab','24 labs'))}${tags('badge',T('Sertifikat','Certificates'))}</div>
 </div></div></section>
 <div class="wrap below"><div class="row spread"><div><small>${T('KURIKULUM','CURRICULUM')}</small><h2>${T('Pilih jalur belajarmu','Choose your path')}</h2></div>${link('paths',T('Lihat semua','View all')+I('arrow',18),'accent')}</div>
 <div class="grid tracks">${cards([0,1,2,5])}</div>
 <section class="split feature"><div><small>LEARN. BUILD. EVOLVE.</small><h2>${T('Tulis, jalankan, pahami.','Write, run, understand.')}</h2><p>${T('Ubah nilai latihan, lalu lihat bagaimana fungsi menghitung XP. Eksperimen ini tidak mengubah progresmu.','Change the exercise count and see how the function computes XP. This demo leaves your progress untouched.')}</p>${link('playground',T('Buka Playground','Open Playground')+I('arrow'),'accent')}</div>
 <div class="panel editor"><small>● ● ●　 /　 demo.js</small><pre><code>function reward(n) {
  return n * 20
}

reward(<b id="num">3</b>)</code></pre><input aria-label="n" type="range" min="0" max="10" value="3" id="demoRange"><strong id="sum">60 XP</strong></div></section>
 <section class="split feature">${sample()}<div><small>AURORA TECHNOLOGY</small><h2>${T('Rayakan progresmu.','Celebrate your progress.')}</h2><p>${T('Selesaikan lab dan kuis untuk mendapatkan sertifikat belajar pribadi dari hemzstudio.','Complete a lab and quiz to earn a personal learning certificate from hemzstudio.')}</p>${link('certificates',T('Koleksi sertifikat','Certificates')+I('arrow'),'accent')}</div></section>
 ${about()}</div></main>`
}
function about(){
 return `<section class="faq"><small>DEVJOURNEY / HEMZSTUDIO</small><h2>${T('Pertanyaan umum','Common questions')}</h2>`+
 [[T('Apa itu DevJourney?','What is DevJourney?'),T('Tempat belajar mandiri buatan hemzstudio. Kamu bisa memilih jalur apa pun. Mulai dari dasar pemrograman jika ini pertama kalinya kamu menulis kode.','Self-paced learning by hemzstudio. Choose any path. Start with programming fundamentals if you are new to coding.')],
 [T('Apakah harus membuat akun?','Do I need an account?'),T('Tidak. Profil lokal tersimpan di browser ini. Ekspor data di Pengaturan sebelum menghapus data browser. Profil akun cloud terpisah dari profil lokal.','No. Local profiles live in this browser. Export data from Settings before clearing storage. Cloud and local profiles are separate.')],
 [T('Bagaimana cara melewati lab?','How do labs work?'),T('Kerjakan tugas kode atau simulasi keputusan, lalu jawab kuis. Journey AI tersedia untuk akun jika layanan diaktifkan. Petunjuk bawaan selalu bisa dibuka.','Complete a coding exercise or decision simulation, then take the quiz. Journey AI is available for accounts when enabled. Built-in hints are always available.')],
 [T('Apakah sertifikat terakreditasi?','Are certificates accredited?'),T('Sertifikat ini catatan belajar mandiri, tanpa akreditasi atau afiliasi lembaga referensi.','Certificates record self-study without accreditation or affiliation with reference providers.')]].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')+'</section>'
}
function cards(indices){
 return indices.map(i=>{
  const t=tracks[i],n=t.lessons.filter(l=>p.done[l.id]).length
  return link('path/'+i,`<div class="row spread"><div class="stone">${I(t.icon,29)}</div>${I('up',19)}</div><h3>${t.name}</h3><p>${L(t.desc)}</p><div class="row spread"><span>0${i+1} / 08</span>${n?`${n}/3`:'3 '+T('materi','lessons')}</div><progress value="${n}" max="3"></progress>`,'panel card').replace('class="panel card"',`class="panel card" style="--a:${t.color}"`)
 }).join('')
}
function catalog(){
 const filters=[['all',T('Semua','All')],['dev','Development'],['cyber','Cybersecurity']]
 return title('01 — 08',T('Jalur belajar','Learning paths'),T('Pilih jalur bebas atau ikuti urutan yang disarankan. Tiap jalur berisi tiga materi pengantar.','Explore freely or follow the suggested sequence. Each track contains three introductory lessons.'))+
 `<div class="row filters">${filters.map(([k,label])=>btn('filter:'+k,label,k===filter?'primary':'soft')).join('')}</div><div class="grid tracks">${cards(tracks.map(t=>t.id).filter(i=>filter==='all'||(filter==='dev'?i<5:i>=5)))}</div>`
}
function roadmap(){
 const t=tracks[id];if(!t?.lessons)return missing()
 const first=t.lessons.find(l=>!p.done[l.id])||t.lessons[0]
 return link('paths',I('back')+T('Semua jalur','All paths'),'accent')+title('PATH / 0'+(+id+1),t.name,L(t.desc))+
 `<div class="split wide"><div>${t.lessons.map(l=>link('learn/'+l.id,`<b>${p.done[l.id]?I('check'):l.index+1}</b><div><h3>${L(l.title)}</h3><span>${l.tests?'JavaScript':T('Simulasi','Simulation')} · 100 XP</span></div>${I('right')}`,'panel step '+(p.done[l.id]?'passed':l===first?'next':''))).join('')}</div>
 <aside class="panel"><small>${T('PROYEK MANDIRI','INDEPENDENT PROJECT')}</small><p>${L(t.project)}</p>${link('projects/'+id,T('Catat proyek','Track project')+I('arrow'),'accent')}<hr>
 ${+id>=6?link('path/5',T('Prasyarat yang disarankan • Dasar keamanan','Recommended prerequisite • Security basics'),'accent'):T('Mulai dari materi pertama atau pilih topik yang kamu perlukan.','Start with the first lesson or select any topic.')}</aside></div>`
}
function choices(list,name){
 let n=(current.track+current.index+(name==='lab'?1:2))%list.length
 return list.map((_,i)=>{let k=(i+n)%list.length;return `<label class="answer"><input type="radio" name="${name}" value="${k}">${E(L(list[k]))}</label>`}).join('')
}
function learn(){
 const l=current
 if(!l)return missing()
 const t=tracks[l.track],done=p.done[id]
 let panes=[T('Materi','Lesson'),'Lab',T('Kuis','Quiz')]
 let main=''
 if(!stage)main=`<small>${T('KONSEP & KEGUNAAN','CONCEPT & USE CASE')}</small><h2>${L(l.title)}</h2><p>${E(L(l.concept))}</p><h3>${T('Contoh','Example')}</h3><pre>${E(l.example)}</pre><p><a class="accent" target="_blank" rel="noreferrer" href="${l.source}">${T('Baca referensi','Read the reference')} ${I('up',16)}</a></p><hr><h3>${T('Target lab','Lab objective')}</h3><p>${E(L(l.task))}</p>${btn('stage:1',T('Masuk lab','Start lab')+I('arrow'),'primary')}`
 else if(stage===1)main=`<small>${l.tests?'JAVASCRIPT':T('SIMULASI','SIMULATION')} / LAB 0${l.index+1}</small><h2>${L(l.title)}</h2><p>${E(L(l.task))}</p>${l.tests?`<textarea class="editor" aria-label="JavaScript" spellcheck="false" id="answer">${E(p.drafts[id]??l.options)}</textarea>`:`<pre>${E(l.example)}</pre>${choices(l.options,'lab')}`}<div class="row">${btn('test',I('play',16)+T('Periksa','Check'),'primary')}${btn('hint',I('spark',17)+T('Petunjuk','Hint'))}${l.tests?btn('reset',T('Ulang','Reset')):''}</div><div id="result" role="status"></div><div id="unlocked">${p.labs[id]?btn('stage:2',T('Buka kuis','Open quiz')+I('arrow'),'primary'):''}</div>`
 else main=`<small>QUIZ / 100 XP</small><h2>${L(l.question)}</h2>${choices(l.answers,'quiz')}${btn('grade',T('Kirim jawaban','Submit answer'),'primary')}<div id="result" role="status"></div>${done?link('certificate/'+id,I('badge')+T('Lihat sertifikat','View certificate'),'accent'):''}`
 return link('path/'+t.id,I('back')+t.name,'accent')+`<div class="row filters">${panes.map((label,i)=>btn('stage:'+i,(i+1)+'. '+label+(i===2&&!p.labs[id]?' '+I('lock',14):''),i===stage?'primary':'soft')).join('')}</div>
 <div class="split wide"><article class="panel prose">${main}</article><aside><section class="panel"><div class="row spread"><small>${T('CATATAN','NOTES')}</small>${btn('fav',I('star',20),p.favorites.includes(id)?'selected plain':'plain',T('Tandai','Bookmark'))}</div><textarea id="note" aria-label="Notes" placeholder="${T('Tulis catatan…','Write a note…')}">${E(p.notes[id])}</textarea><span>${T('Tersimpan otomatis','Autosaved')}</span></section>
 <section class="panel"><h3>${I('spark')} Journey AI</h3><p>${T('Petunjuk sesuai materi tersedia tanpa akun.','Lesson hints work without an account.')}</p>${btn('hint',T('Lihat petunjuk','Show hint'))}${user?`<form id="ai"><label>${T('Pertanyaan untuk Gemini (tanpa data pribadi)','Ask Gemini (omit personal data)')}<textarea name="question" required maxlength="800"></textarea></label><button class="soft">${T('Tanya AI','Ask AI')}</button></form><p id="reply"></p>`:''}</section>
 ${link('feedback/'+id,T('Laporkan kesalahan materi','Report a content issue'),'accent')}</aside></div>`
}
function playground(){
 let example=playMode==='py'?`def reward(n):\n    return n * 20\n\nprint(reward(3), 'XP')`:playMode==='js'?`const xp = [20, 30, 50];\nconst total = xp.reduce((a, b) => a + b, 0);\nconsole.log("DevJourney", total, "XP");`:`<style>\n  body { background:#15152c; color:white; font:18px system-ui; padding:24px }\n  h1 { color:#af98ff }\n</style>\n<h1>DevJourney</h1>\n<p>Learn. Build. Evolve.</p>`
 return title('SANDBOX','Playground',T('Uji JavaScript di konsol atau lihat pratinjau HTML dan CSS.','Try JavaScript in the console or preview HTML and CSS.'))+`<div class="row filters">${btn('mode:js','JavaScript',playMode==='js'?'primary':'soft')}${btn('mode:py','Python',playMode==='py'?'primary':'soft')}${btn('mode:html','HTML + CSS',playMode==='html'?'primary':'soft')}</div><div class="split"><div class="panel">${playMode==='py'?'<p>'+T('Python memakai Pyodide dari jsDelivr. Unduhan pertama perlu internet. Gunakan print() untuk output.','Python loads Pyodide from jsDelivr. The first download needs internet. Use print() for output.')+'</p>':''}<textarea id="play" class="editor tall" spellcheck="false" aria-label="Code">${E(p.drafts[playMode]??example)}</textarea><div class="row">${btn('run',I('play',16)+T('Jalankan','Run'),'primary')}${btn('resetPlay','Reset')}</div></div><section class="panel"><small>${playMode!=='html'?'CONSOLE':'PREVIEW'}</small><div id="output" role="status"><p>${T('Klik Jalankan untuk melihat hasil.','Press Run to see the result.')}</p></div></section></div>`
}
function login(){
 return `<div class="compact">${title('DEVJOURNEY',T('Selamat datang','Welcome'))}<div class="panel">${user?btn('logout',T('Keluar','Sign out')):cloud?`<form id="auth"><label>Email<input type="email" name="email" autocomplete="email" required></label><label>${T('Kata sandi','Password')}<input type="password" name="password" minlength="8" required></label><div class="row"><button class="primary" value="signin">${T('Masuk','Sign in')}</button><button class="soft" value="signup">${T('Daftar','Sign up')}</button></div></form>${btn('google',T('Masuk dengan Google','Continue with Google'),'outline')}<hr>`:`<h3>${T('Profil lokal','Local profile')}</h3><p>${T('Belajar tanpa kata sandi. Data tersimpan di browser ini. Login Google dan email memerlukan konfigurasi Supabase.','Learn without a password. Data stays in this browser. Google and email require Supabase setup.')}</p>`}${!user?link(p.name?'dashboard':'onboarding',T('Lanjut di perangkat ini','Continue on this device')+I('arrow'),'primary'):''}</div></div>`
}
function profile(){
 return `<div class="compact">${title(user?'CLOUD':'LOCAL',page==='settings'?T('Pengaturan','Settings'):T('Mulai perjalananmu','Start your journey'))}<section class="panel"><form id="profile"><label>${T('Nama pada sertifikat','Name on certificates')}<input name="name" maxlength="42" required pattern=".*\\S.*" value="${E(p.name)}" placeholder="Nama / Name"></label>
 <label>${T('Jalur pilihan','Preferred path')}<select name="focus">${tracks.map(t=>`<option value="${t.id}" ${p.focus===t.id?'selected':''}>${t.name}</option>`).join('')}</select></label>
 <label>${T('Target materi per hari','Daily lesson goal')}<select name="target">${[1,2,3].map(i=>`<option ${i===p.target?'selected':''}>${i}</option>`).join('')}</select></label>
 <button class="primary">${T('Simpan & lanjut','Save & continue')}${I('arrow')}</button></form>
 ${page==='settings'?`<hr><div class="row">${btn('theme',T('Tema','Theme'))}${btn('motion',T('Animasi','Motion')+' · '+(pref.quiet?'Off':'On'))}${btn('export',I('down')+' JSON')}${user?btn('logout',T('Keluar','Sign out')):link('login','Login','soft')}</div>`:''}</section></div>`
}
function dashboard(){
 if(!p.name)return profile()
 const s=stats(p),next=(p.last&&!p.done[p.last]&&find(p.last))||tracks[p.focus].lessons.find(l=>!p.done[l.id])||lessons.find(l=>!p.done[l.id])
 return `${title(user?'CLOUD':'LOCAL',T('Halo, ','Hello, ')+E(p.name)+'!')}<div class="grid stats">${[['bolt',s.xp,'XP'],['flame',s.streak,T('Hari beruntun','Day streak')],['gem',s.gems,'Gems'],['badge',s.count,T('Sertifikat','Certificates')]].map(([i,v,l])=>`<section class="panel">${I(i,24)}<h2>${v}</h2>${l}</section>`).join('')}</div>
 <div class="split"><div class="panel"><small>LEVEL ${s.level} / ${['Beginner','Explorer','Builder','Developer','Specialist','Expert','Master'][s.level-1]}</small><progress max="400" value="${s.xp%400}"></progress>${next?`<h2>${L(next.title)}</h2><p>${tracks[next.track].name}</p>${link('learn/'+next.id,T('Lanjut belajar','Continue')+I('arrow'),'primary')}`:`<h2>${T('Semua materi selesai','All lessons completed')}</h2>`}</div>
 <div class="panel"><small>${T('MISI HARI INI','DAILY QUEST')}</small><h2>${s.daily} / ${p.target}</h2><p>${T('Materi selesai hari ini','Lessons completed today')}</p><progress max="${p.target}" value="${s.daily}"></progress><div class="row">${link('rewards',I('cup')+' Rewards','soft')}${link('settings',T('Pengaturan','Settings'),'soft')}</div></div></div>
 <div class="row filters">${user?.app_metadata?.role==='admin'?link('admin','Admin Studio','soft'):''}${link('paths',I('map')+T('Jalur belajar','Paths'),'soft')}${link('notebook',I('book')+T('Catatan','Notes'),'soft')}${link('projects',I('branch')+T('Proyek','Projects'),'soft')}${link('certificates',I('badge')+T('Sertifikat','Certificates'),'soft')}</div>
 <section class="panel"><small>${T('AKTIVITAS 28 HARI','28-DAY ACTIVITY')}</small><div class="heat">${Array.from({length:28},(_,i)=>{let d=new Date;d.setDate(d.getDate()+i-27);return `<i title="${today(d)}" class="${p.days.includes(today(d))?'hit':''}"></i>`}).join('')}</div>${tracks.map(t=>`<div class="row spread"><span>${t.name}</span><progress max="3" value="${t.lessons.filter(l=>p.done[l.id]).length}"></progress></div>`).join('')}</section>`
}
function rewards(){
 const s=stats(p)
 return title('LEVEL '+s.level,'Rewards',s.gems+' gems · '+T('10 gems per materi baru','10 gems per new lesson'))+
 `<div class="grid">${[['code','Hello World',s.count>=1],['flame','On Fire',s.streak>=7],['cup','Summit',s.count===24]].map(([i,t,v],j)=>`<div class="panel ${v?'won':''}">${I(v?i:'lock',32)}<h3>${t}</h3>${['1 '+T('materi','lesson'),'7 '+T('hari berturut','consecutive days'),'24 '+T('materi','lessons')][j]}</div>`).join('')}</div><h2>${T('Warna aksen','Accent colors')}</h2><div class="row">${['Aurora','Lagoon','Rose'].map((x,i)=>btn('skin:'+i,x+(p.skin===i?' ✓':!i||p.owned.includes(i)?'':' · 30 gems'),'soft')).join('')}</div>`
}
function notebook(){
 return title('DASHBOARD',T('Catatan & marka','Notes & bookmarks'))+(lessons.filter(l=>p.notes[l.id]||p.favorites.includes(l.id)).map(l=>link('learn/'+l.id,`<h3>${p.favorites.includes(l.id)?I('star'):''} ${L(l.title)}</h3><p>${E(p.notes[l.id])}</p>`,'panel note')).join('')||link('paths',T('Buka materi untuk menambahkan catatan','Open a lesson to add notes')+I('arrow'),'accent'))
}
function projects(){
 return title('PORTFOLIO',T('Proyek mandiri','Independent projects'),T('Simpan rancangan, hasil, dan tautan proyek.','Save your plans, findings and project links.'))+tracks.map(t=>`<details ${String(t.id)===id?'open':''}><summary>${t.name}${p.projects[t.id]?' •':''}</summary><p>${L(t.project)}</p><textarea aria-label="${t.name}" data-project="${t.id}">${E(p.projects[t.id])}</textarea></details>`).join('')
}
function sample(c,l){
 return `<div class="cert"><div class="row spread"><b>Dev<span>Journey</span></b><svg width="9%" viewBox="0 0 54 30" stroke="white" stroke-width="4" fill="none"><path d="M3 2v26M3 15h17M20 2v26M51 4H35L29 10l19 10-5 6H27"/></svg></div>
 <div class="certTitle">Certificate of Completion</div>
 <div>This certificate is awarded to</div><strong>${c?E(c.who):T('Nama Kamu','Your Name')}</strong>
 <div>For completing the lesson and practical assessment</div><b>${l?E(L(l.title)):'Programming Fundamentals'}</b><hr><div class="row spread"><div>${c?E(c.key)+' · '+E(c.date):'PREVIEW'}<br>Issued by hemzstudio · Personal learning</div>${c&&makeQR?'<img id="qr" alt="QR" hidden>':''}</div></div>`
}
function certificates(){
 const list=lessons.filter(l=>p.done[l.id])
 return title('AURORA TECHNOLOGY',T('Sertifikat saya','My certificates'),T('Bukti belajar mandiri dari hemzstudio. Tidak terakreditasi.','Personal learning records from hemzstudio. No formal accreditation.'))+(!list.length?`<div class="split">${sample()}<div><h2>${T('Koleksimu masih kosong','Your collection is empty')}</h2><p>${T('Lulus lab dan kuis pertama untuk membuka sertifikat.','Pass a lab and quiz to unlock a certificate.')}</p>${link('paths',T('Pilih materi','Choose a lesson'),'primary')}</div></div>`:`<div class="grid">${list.map(l=>link('certificate/'+l.id,`${I('badge',32)}<h3>${L(l.title)}</h3>${E(p.done[l.id].date)} · ${T('Buka','Open')} →`,'panel')).join('')}</div>`)
}
function certificate(){
 if(!current||!p.done[id])return certificates()
 return `<div class="award">${sample(p.done[id],current)}<p>${T('Bukti belajar mandiri. Verifikasi hanya berlaku di profil penerbit.','Personal learning record. Verification only works in the issuing profile.')}</p><div class="row">${btn('print',I('down')+T('Cetak / simpan PDF','Print / Save PDF'),'primary')}${link('verify/'+p.done[id].key,T('Periksa ID','Check ID'),'soft')}${link('dashboard',T('Lanjut','Continue')+I('arrow'),'soft')}</div></div>`
}
async function qr(){
 const img=$('#qr')
 if(!img||!makeQR)return
 try{img.src=await makeQR(location.origin+'/verify/'+p.done[id].key);img.hidden=false}catch{img.hidden=true}
}
function verification(){
 const l=lessons.find(l=>p.done[l.id]?.key===id)
 return title('HEMZSTUDIO',l?T('ID ditemukan di profil ini','ID found in this profile'):T('ID tidak ditemukan di profil ini','ID absent from this profile'))+(l?link('certificate/'+l.id,L(l.title),'primary'):'')
}

function feedback(){
 return `<div class="compact">${title('HEMZSTUDIO',T('Kritik dan saran','Feedback'),cloud?T('Masukan dikirim ke pengelola DevJourney.','Feedback goes to the DevJourney team.'):T('Mode lokal menyimpan masukan di browser. Unduh salinan untuk dibagikan ke pengelola.','Local mode keeps feedback in this browser. Download a copy to share with the maintainer.'))}
 <form id="feedback" class="panel"><label>${T('Kategori','Category')}<select name="category">${['Content','Bug','UI/UX','Feature','Other'].map((x,i)=>`<option ${current?i===0?'selected':'':i===3?'selected':''} value="${x}">${[T('Koreksi materi','Content'), 'Bug','UI/UX',T('Usulan fitur','Feature'),T('Lainnya','Other')][i]}</option>`).join('')}</select></label>
 ${current?`<p>${L(current.title)}</p>`:''}<label>${T('Penilaian','Rating')}<select name="rating">${[5,4,3,2,1].map(i=>`<option value="${i}">${i} / 5</option>`).join('')}</select></label>
 <label>${T('Pesan','Message')}<textarea name="message" minlength="5" maxlength="2000" required></textarea></label>
 <label>${T('Email (opsional)','Email (optional)')}<input name="email" maxlength="200" type="email"></label>
 <div class="row"><button class="primary">${cloud?T('Kirim','Send'):T('Simpan lokal','Save locally')}${I('arrow')}</button>${!cloud?btn('feedbackFile',I('down')+' JSON'):''}</div></form></div>`
}
function admin(){
 return title('ADMIN STUDIO','Feedback')+(user?btn('tickets',T('Buka tiket','Load tickets'))+'<div id="tickets"></div>':link('login','Login','primary'))
}
function modal(html){
 const dialog=$('#dialog')
 dialog.innerHTML=btn('close',I('close'),'plain close',T('Tutup','Close'))+html
 dialog.showModal()
}
function input(e){
 const el=e.target
 if(el.id==='demoRange'){$('#num').textContent=el.value;$('#sum').textContent=(el.value*20)+' XP';return}
 if(el.id==='note')p.notes[id]=el.value
 else if(el.id==='answer')p.drafts[id]=el.value
 else if(el.id==='play')p.drafts[playMode]=el.value
 else if(el.dataset.project)p.projects[el.dataset.project]=el.value
 else return
 write(key,p)
 clearTimeout(input.timer)
 input.timer=setTimeout(save,500)
}
function download(data,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 a.download='devjourney-'+name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
async function submit(e){
 e.preventDefault()
 const form=e.target,values=Object.fromEntries(new FormData(form)),button=e.submitter
 if(button)button.disabled=true
 try{
  if(form.id==='profile'){
   const focus=+values.focus
   if(!values.name.trim())return
   if(focus!==p.focus)p.last=''
   Object.assign(p,{name:values.name.trim(),focus,target:+values.target});save()
   if(pending&&current&&finish(p,current.id)){save();pending='';go('certificate/'+current.id)}else{go(pending||'dashboard');pending=''}
  }else if(form.id==='auth'){
   const signup=button?.value==='signup'
   const {data,error}=signup?await cloud.auth.signUp({...values,options:{emailRedirectTo:location.origin+'/login'}}):await cloud.auth.signInWithPassword(values)
   if(error)throw error
   if(data.session)location.assign('/login')
   else show(T('Periksa kotak masuk untuk konfirmasi.','Check your inbox for confirmation.'))
  }else if(form.id==='feedback'){
   values.lesson=current?.id||null;values.rating=+values.rating
   if(values.message.trim().length<5)return show(T('Tulis minimal lima karakter.','Write five characters or more.'))
   if(cloud){
    const {error}=await cloud.from('feedback').insert(values)
    if(error)throw error
   }else write('feedback',[...read('feedback',[]),values])
   form.reset()
   show(cloud?T('Masukan terkirim.','Sent.'):volatile?T('Gagal menyimpan','Could not save'):T('Tersimpan di browser ini.','Saved in this browser.'))
  }else if(form.id==='ai'){
   const reply=$('#reply');reply.textContent='…'
   const {data}=await cloud.auth.getSession()
   const res=await fetch('/api/tutor',{method:'POST',headers:{Authorization:'Bearer '+data.session.access_token,'Content-Type':'application/json'},body:JSON.stringify({topic:L(current.title),question:values.question,lang:pref.lang})})
   const answer=await res.json()
   reply.textContent=answer.text||T('AI belum aktif atau kuota habis. Coba petunjuk bawaan.','AI unavailable or quota exceeded. Try the built-in hint.')
  }
 }catch(err){show(err.message||'Error')}
 finally{if(button)button.disabled=false}
}
async function click(e){
 const a=e.target.closest('a')
 if(a&&!local&&a.getAttribute('href')?.startsWith('/')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();go(a.getAttribute('href').slice(1));return}
 const target=e.target.closest('[data-do]')
 if(!target)return
 const [op,arg]=target.dataset.do.split(':')
 const l=current
 try{
 switch(op){
 case 'menu':$('#drawer').hidden=!$('#drawer').hidden;break
 case 'lang':case 'theme':case 'motion':
   if(op==='lang')pref.lang=pref.lang==='id'?'en':'id'
   else if(op==='theme')pref.light=!pref.light
   else pref.quiet=!pref.quiet
   write('ui',pref);render(true);break
 case 'close':pending='';$('#dialog').close();break
 case 'demo':
   modal(`<small>DEVJOURNEY / DEMO</small><h2>${T('Coba satu tantangan','Try a challenge')}</h2><pre>const xp = 20;\nconsole.log(xp * 3);</pre><p>${T('Apa yang muncul di konsol?','What appears in the console?')}</p><div class="row">${[23,60,203].map(n=>btn('try:'+n,n)).join('')}</div><p id="response" role="status"></p>`);break
 case 'try':
   $('#response').innerHTML=arg==='60'?T('Tepat! 20 × 3 menghasilkan 60.','Correct! 20 × 3 yields 60.')+'<br>'+link('learn/0-0',T('Mulai materi pertama','Try the first lesson')+I('arrow'),'accent'):T('Coba lagi. Tanda * berarti perkalian.','Try again. The * operator multiplies.');break
 case 'filter':filter=arg;render(true);break
 case 'stage':
   if(arg==='2'&&!p.labs[id])return show(T('Lulus lab terlebih dahulu.','Pass the lab first.'))
   stage=+arg;render();window.scrollTo(0,0);break
 case 'hint':modal(`<small>DEVJOURNEY</small><h2>${T('Petunjuk','Hint')}</h2><p>${E(L(l.hint))}</p><pre>${E(l.example)}</pre>`);break
 case 'fav':
   p.favorites=p.favorites.includes(id)?p.favorites.filter(x=>x!==id):[...p.favorites,id]
   target.classList.toggle('selected');save();break
 case 'reset':delete p.drafts[id];save();render(true);break
 case 'test':{
   const result=$('#result')
   target.disabled=true
   let ok=false
   if(l.tests){
    const {output,error}=await engine.run($('#answer').value,l.tests)
    if(!result.isConnected)return
    target.disabled=false
    if(error){result.textContent=error;return}
    ok=l.tests.every(([,expected],i)=>JSON.stringify(expected)===output[i])
    result.innerHTML='<pre>'+E(l.tests.map(([x,y],i)=>`${JSON.stringify(x)} → ${output[i]}  ${JSON.stringify(y)===output[i]?'✓':T('target','expected')+' '+y}`).join('\n'))+'</pre>'
   }else{
    ok=$('input[name=lab]:checked')?.value==='0'
    target.disabled=false
    result.textContent=ok?'':T('Belum tepat. ','Try again. ')+L(l.hint)
   }
   if(ok){
    p.labs[id]=true;save()
    $('#unlocked').innerHTML=`<p class="good">${T('Lab lulus. Saatnya kuis.','Lab passed. Quiz unlocked.')}</p>`+btn('stage:2',T('Buka kuis','Open quiz')+I('arrow'),'primary')
   }
   break
 }
 case 'grade':{
   if($('input[name=quiz]:checked')?.value!=='0'){
     $('#result').textContent=T('Belum tepat. Tinjau contoh lalu coba lagi.','Review the example and retry.');return
   }
   if(!p.name){pending='learn/'+id;modal(`<h2>${T('Nama sertifikat','Certificate name')}</h2>${profile()}`);return}
   if(finish(p,id)){
     save()
     modal(`<div class="win">${I('cup',68)}<h2>${T('Materi tuntas!','Lesson complete!')}</h2><p>+100 XP　 +10 gems</p>${link('certificate/'+id,T('Buka sertifikat','View certificate')+I('arrow'),'primary')}</div>`)
   }else go('certificate/'+id)
   break
 }
 case 'mode':playMode=arg;render(true);break
 case 'resetPlay':delete p.drafts[playMode];save();render(true);break
 case 'run':{
   const out=$('#output'),code=$('#play').value
   if(playMode==='html'){
    const frame=document.createElement('iframe')
    frame.sandbox='';frame.title='HTML preview'
    frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">`+code
    out.replaceChildren(frame)
   }else{
    target.disabled=true;out.textContent='…'
    const {error,output}=await engine.run(code,null,playMode==='py')
    out.textContent=error||output.join('\n')||T('Selesai tanpa output.','Done without output.');target.disabled=false
   }
   break
 }
 case 'print':window.print();break
 case 'export':download(p,'progress');break
 case 'feedbackFile':download(read('feedback',[]),'feedback');break
 case 'skin':
   if(+arg&&!p.owned.includes(+arg)){
    if(stats(p).gems<30)return show(T('Perlu 30 gems.','Requires 30 gems.'))
    p.owned.push(+arg)
   }
   p.skin=+arg;save();render(true);break
 case 'google':{
   const {error}=await cloud.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/login'}})
   if(error)throw error;break
 }
 case 'logout':save();await queue;await cloud.auth.signOut();location.assign('/');break
 case 'tickets':{
   const {data,error}=await cloud.from('feedback').select('*').order('created_at',{ascending:false}).limit(80)
   if(error)throw error
   $('#tickets').innerHTML=data.map(t=>`<article class="panel"><small>${E(t.category)} / ${E(t.lesson)} / ${t.rating} / ${E(t.status)}</small><p>${E(t.message)}</p><p>${E(t.email)}</p>${t.status==='open'?btn('resolve:'+t.id,'Resolve'):''}</article>`).join('')||T('Tidak ada tiket yang dapat diakses.','No accessible tickets.')
   break
 }
 case 'resolve':{
   const {error}=await cloud.from('feedback').update({status:'resolved'}).eq('id',arg)
   if(error)throw error
   target.replaceWith('Resolved');break
 }
 }
 }catch(error){target.disabled=false;show(error.message)}
}

 const views={paths:catalog,journey:catalog,path:roadmap,learn:learn,playground:playground,login:login,onboarding:profile,settings:profile,dashboard:dashboard,certificates:certificates,certificate:certificate,feedback:feedback,about:about,notebook:notebook,projects:projects,verify:verification,rewards:rewards,admin:admin}
 const events=new AbortController(),options={signal:events.signal}
 root.addEventListener('click',click,options)
 root.addEventListener('submit',submit,options)
 root.addEventListener('input',input,options)
 root.addEventListener('pointermove',e=>{
  if(page||pref.quiet||e.pointerType==='touch')return
  const land=$('.terrain')
  if(land)land.style.transform=`translate(${(e.clientX/innerWidth-.5)*12}px,${(e.clientY/innerHeight-.5)*9}px)`
 },options)
 window.addEventListener(local?'hashchange':'popstate',navigate,options)
 async function boot(){
  if(cloud){
   try{
    const {data}=await cloud.auth.getSession()
    user=data.session?.user
    if(user){
      key=user.id;p={...blank(),...read(key,{})}
      const res=await cloud.from('journeys').select('state').eq('id',key).maybeSingle()
      if(res.data)p={...blank(),...res.data.state}
      if(res.error){user=null;key='guest';p={...blank(),...read(key,{})};volatile=true}
    }
   }catch{volatile=true}
  }
  if(closed)return
  if(user&&(location.pathname==='/login'||location.pathname==='/register'))return go(p.name?'dashboard':'onboarding')
  navigate()
 }
 boot()
 return ()=>{closed=true;events.abort();clearTimeout(toastTimer)}
}

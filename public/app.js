window.mountJourney = function mountJourney(root,cloud,makeQR){
 const {tracks,engine,art}=window,{blank,stats,finish,escape:E,today}=engine,{icon:I}=art
 // Presentation order is independent of persistent course and credential IDs.
 const ordered=tracks.length===30?[15,0,17,18,14,16,4,19,1,20,24,25,11,10,2,28,29,3,8,22,12,23,13,21,5,9,26,6,7,27].map(i=>tracks[i]):tracks
 const lessons=tracks.flatMap(t=>t.lessons),find=id=>lessons.find(l=>l.id===id)
 const local=!makeQR, careers=window.careers
 let githubToken=null
 let registry=[], syncFailed=false, cloudError=false
 const modules=t=>t.lessons.filter(l=>p.completed[l.id]).length
 const match=window.matches
 const credential=t=>registry.find(c=>c.course===t.id)||(p.awards[t.id]?{...p.awards[t.id],public:false}:null)
 const rubric=l=>l.work
 const stamp=()=>{const d=today();if(!p.days.includes(d))p.days.push(d)}
 const authenticated=async()=>({Authorization:'Bearer '+(await cloud.auth.getSession()).data.session?.access_token})
 const read=(key,def)=>{try{return JSON.parse(localStorage.getItem('dj:'+key))??def}catch{return def}}
 let volatile=false
 const write=(key,val)=>{try{localStorage.setItem('dj:'+key,JSON.stringify(val))}catch{volatile=true}}
 let pref=read('ui',{lang:'id',light:false,quiet:matchMedia('(prefers-reduced-motion: reduce)').matches}),user=null
 const T=(id,en)=>pref.lang==='id'?id:en??String(id).split('|')[1]??id
 const L=x=>T(...x.split('|'))
 let key='',p=blank(),queue=Promise.resolve(),closed=false
 let route='',page='',id='',current,toastTimer,scene='',filter='all',pending='',playMode='js',stage=0
 const $=s=>root.querySelector(s)
 const show=(msg)=>{const el=$('#notice');if(!el)return;el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4200)}
 const save=()=>{
   if(!user||cloudError)return
   const data={id:user.id,state:JSON.parse(JSON.stringify(p))}
   queue=queue.then(async()=>{
     const {error}=await cloud.from('journeys').upsert(data)
     if(error)throw error
     syncFailed=false;if($('#syncStatus'))$('#syncStatus').hidden=true
   }).catch(()=>{syncFailed=true;show(T('Progres belum tersimpan di database. Periksa koneksi dan coba lagi.','Database save failed. Check your connection and try again.'));const status=$('#syncStatus');if(status)status.hidden=false})
 }
 const openPages=new Set(['','login','register','about','paths','journey','careers','career','path','verify','feedback','member'])
 const restricted=path=>!openPages.has(path.split('/')[0])
 const intended=()=>{const url=sessionStorage.getItem('dj:next')||'';return /^(?:learn|exam|certificate|projects|dashboard|certificates|profile|settings|playground|rewards|notebook|onboarding)(?:\/[\w-]+)?$/.test(url)?url:''}
 const address=path=>local?'#/'+path:'/'+path
 function go(path=''){
   if(local){if(location.hash!==address(path)){location.hash=address(path);return}}
   else history.pushState({},'',address(path))
   navigate()
 }
 function navigate(){
   route=(local?location.hash.slice(1):location.pathname).replace(/^\/|\/$/g,'')
   if(!user&&restricted(route)){
    sessionStorage.setItem('dj:next',route)
    history.replaceState({},'','/login')
    route='login'
   }
   ;[page,id]=route.split('/')
   if(page==='register')page='login'
   if(page==='admin'&&user?.app_metadata?.role!=='admin')page='missing'
   current=find(id)
   stage=page==='learn'&&current?(p.stage[id]||0):0;filter='all';pending='';query=''
   if(page==='learn'&&current){p.last=id;p.focus=current.track;save()}
   render();window.scrollTo(0,0)
 }
 const brand=()=>`<a class="brand" href="${address('')}"><img width="36" height="36" src="${local?'public/':'/'}mark.svg" alt="">Dev<span>Journey</span></a>`
 const link=(path,label,cls='')=>`<a class="${cls}" href="${E(address(path))}">${label}</a>`
 const btn=(action,label,cls='soft',title='')=>`<button type="button" data-do="${action}" class="${cls}" ${title?`aria-label="${title}" title="${title}"`:''}>${label}</button>`
 const title=(k,h,desc='')=>`<div class="title"><small>${k}</small><h1>${h}</h1>${desc?`<p>${desc}</p>`:''}</div>`
 const tags=(icon,label)=>`<span class="tag">${I(icon,17)}${label}</span>`
 const navLinks=()=>[['',T('Beranda','Home')],['careers',T('Karier','Careers')],['paths',T('Kursus','Courses')],['playground','Playground'],['certificates',T('Sertifikat','Certificates')],['feedback',T('Kritik & Saran','Feedback')]].map(([url,name])=>link(url,name,(page===url||url==='paths'&&['path','learn','exam'].includes(page))?'active':'')).join('')
 function header(){
   return `<header><div class="wrap bar">${brand()}<nav>${navLinks()}</nav><div class="actions">${btn('lang',I('globe',17)+pref.lang.toUpperCase(),'plain','ID / EN')}${btn('theme',I(pref.light?'moon':'sun'),'plain',T('Ganti tema','Switch theme'))}${link(user?'dashboard':'login',user?I('user',17)+T('Dasbor','Dashboard'):T('Masuk','Sign in')+I('up',16),'outline account')}${btn('menu',I('menu'),'plain menu','Menu')}</div></div><nav id="drawer" hidden>${navLinks()}</nav></header>`
 }
 const footer=()=>`<footer><div class="wrap">${brand()}<span>by hemzstudio</span>${link('about',T('Tentang','About'))}${link('feedback',T('Kritik & Saran','Feedback'))}${link('settings',T('Pengaturan','Settings'))}${btn('motion',I(pref.quiet?'play':'pause',16)+T('Animasi','Motion'),'plain')}</div></footer>`
 function render(stay=false){
   document.documentElement.lang=pref.lang
   document.documentElement.className=(pref.light?'light ':'')+(pref.quiet?'quiet ':'')+'skin'+p.skin
   const oldY=scrollY
   let view=Object.hasOwn(views,page)?views[page]:missing
   root.innerHTML=header()+'<div id="syncStatus" role="alert" class="wrap focus" '+(syncFailed?'':'hidden')+'>'+T('Progres belum tersinkron.','Progress not synced.')+btn('retrySync',T('Coba lagi','Retry'))+'</div>'+(page?`<main class="wrap inner">${view()}</main>`:home())+footer()+'<div id="notice" role="status" hidden></div><dialog id="dialog"></dialog>'
   if(stay)window.scrollTo(0,oldY)
   if(page==='certificate'&&tracks[id]?.lessons)qr()
   if(page==='verify'&&id)verify()
   if(page==='member'&&id)member()
   
   if(volatile)show(T('Preferensi browser tidak dapat disimpan.','Browser preferences could not be saved.'))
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
 <p>${T('Dari baris kode pertama hingga proyek nyata. Pilih jalurmu, taklukkan lab, dan raih sertifikat setelah lulus ujian akhir.','From your first line of code to real projects. Choose a path, solve hands-on labs and earn a certificate after the final exam.')}</p>
 <div class="row">${link(user?'dashboard':'login',T(p.name?'Lanjut Belajar':'Mulai Belajar',p.name?'Continue':'Start Learning')+I('arrow'),'primary')}${user?btn('demo',I('play',17)+T('Coba Demo','Try Demo'),'glass'):link('paths',T('Lihat kursus','Explore courses'),'glass')}</div>
 <div class="facts">${tags('map',T('8 karier','8 careers'))}${tags('lab',lessons.length+T(' lab',' labs'))}${tags('badge',T('Sertifikat','Certificates'))}</div>
 </div></div></section>
 <div class="wrap below">${careerList(true)}<div class="row spread"><div><small>${T('KURIKULUM','CURRICULUM')}</small><h2>${T('Pilih jalur belajarmu','Choose your path')}</h2></div>${link('paths',T('Lihat semua','View all')+I('arrow',18),'accent')}</div>
 <div class="grid tracks">${cards(local?[0,1,2,5]:[15,1,28,5])}</div>
 <section class="split feature"><div><small>LEARN. BUILD. EVOLVE.</small><h2>${T('Tulis, jalankan, pahami.','Write, run, understand.')}</h2><p>${T('Ubah nilai latihan, lalu lihat bagaimana fungsi menghitung XP. Eksperimen ini tidak mengubah progresmu.','Change the exercise count and see how the function computes XP. This demo leaves your progress untouched.')}</p>${link('playground',T('Buka Playground','Open Playground')+I('arrow'),'accent')}</div>
 <div class="panel editor"><small>● ● ●　 /　 demo.js</small><pre><code>function reward(n) {
  return n * 20
}

reward(<b id="num">3</b>)</code></pre><input aria-label="n" type="range" min="0" max="10" value="3" id="demoRange"><strong id="sum">60 XP</strong></div></section>
 <section class="split feature">${sample()}<div><small>AURORA TECHNOLOGY</small><h2>${T('Rayakan progresmu.','Celebrate your progress.')}</h2><p>${T('Selesaikan semua modul dan lulus ujian akhir untuk memperoleh satu sertifikat kursus dari hemzstudio.','Complete all modules and the final exam to earn a course certificate from hemzstudio.')}</p>${link('certificates',T('Koleksi sertifikat','Certificates')+I('arrow'),'accent')}</div></section>
 ${about()}</div></main>`
}
function about(){
 return `<section class="faq"><small>DEVJOURNEY / HEMZSTUDIO</small><h2>${T('Pertanyaan umum','Common questions')}</h2>`+
 [[T('Apa itu DevJourney?','What is DevJourney?'),T('Tempat belajar mandiri buatan hemzstudio. Kamu bisa memilih jalur apa pun. Mulai dari dasar pemrograman jika ini pertama kalinya kamu menulis kode.','Self-paced learning by hemzstudio. Choose any path. Start with programming fundamentals if you are new to coding.')],
 [T('Apakah harus membuat akun?','Do I need an account?'),T('Ya. Masuk untuk membuka materi, mengerjakan lab, dan menyimpan progres. Katalog dan roadmap dapat dilihat tanpa akun.','Yes. Sign in to study, use labs and save progress. Catalog and roadmaps are public.')],
 [T('Bagaimana cara melewati lab?','How do labs work?'),T('Kerjakan tugas kode atau simulasi keputusan, lalu jawab kuis. Journey AI tersedia untuk akun jika layanan diaktifkan. Petunjuk bawaan selalu bisa dibuka.','Complete a coding exercise or decision simulation, then take the quiz. Journey AI is available for accounts when enabled. Built-in hints are always available.')],
 [T('Apakah sertifikat terakreditasi?','Are certificates accredited?'),T('Sertifikat ini catatan belajar mandiri, tanpa akreditasi atau afiliasi lembaga referensi.','Certificates record self-study without accreditation or affiliation with reference providers.')]].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')+'</section>'
}
function cards(indices){
 return indices.map(i=>{
  const t=tracks[i],n=t.lessons.filter(l=>p.completed[l.id]).length
  return link('path/'+i,`<div class="row spread"><div class="stone">${I(t.icon,29)}</div>${I('up',19)}</div><h3>${E(t.display||t.name)}</h3><p>${L(t.desc)}</p><div class="row spread"><span>${n?Math.round(n/t.lessons.length*100)+'%':T('Mulai belajar','Start learning')}</span>${n?`${n}/${t.lessons.length}`:t.lessons.length+' '+T('modul','modules')}</div><progress value="${n}" max="${t.lessons.length}"></progress>`,'panel card').replace('class="panel card"',`class="panel card" style="--a:${t.color}"`)
 }).join('')
}
function choices(list,name){
 let n=(current.track+current.index+(name==='lab'?1:2))%list.length
 return list.map((_,i)=>{let k=(i+n)%list.length;return `<label class="answer"><input type="radio" name="${name}" value="${k}">${E(L(list[k]))}</label>`}).join('')
}
function playground(){
 let example=playMode==='py'?`def reward(n):\n    return n * 20\n\nprint(reward(3), 'XP')`:playMode==='js'?`const xp = [20, 30, 50];\nconst total = xp.reduce((a, b) => a + b, 0);\nconsole.log("DevJourney", total, "XP");`:`<style>\n  body { background:#15152c; color:white; font:18px system-ui; padding:24px }\n  h1 { color:#af98ff }\n</style>\n<h1>DevJourney</h1>\n<p>Learn. Build. Evolve.</p>`
 return title('SANDBOX','Playground',T('Uji JavaScript di konsol atau lihat pratinjau HTML dan CSS.','Try JavaScript in the console or preview HTML and CSS.'))+`<div class="row filters">${btn('mode:js','JavaScript',playMode==='js'?'primary':'soft')}${btn('mode:py','Python',playMode==='py'?'primary':'soft')}${btn('mode:html','HTML + CSS',playMode==='html'?'primary':'soft')}</div><div class="split"><div class="panel">${playMode==='py'?'<p>'+T('Gunakan print() untuk output. Versi file memuat Pyodide dari jsDelivr dan perlu internet.','Use print() for output. The file edition loads Pyodide from jsDelivr and needs internet.')+'</p>':''}<textarea id="play" class="editor tall" spellcheck="false" aria-label="Code">${E(p.drafts[playMode]??example)}</textarea><div class="row">${btn('run',I('play',16)+T('Jalankan','Run'),'primary')}${btn('resetPlay','Reset')}</div></div><section class="panel"><small>${playMode!=='html'?'CONSOLE':'PREVIEW'}</small><div id="output" role="status"><p>${T('Klik Jalankan untuk melihat hasil.','Press Run to see the result.')}</p></div></section></div>`
}
function login(){
 const heading=title('DEVJOURNEY',T('Selamat datang','Welcome'),T('Masuk untuk belajar dan menyimpan progresmu.','Sign in to learn and save your progress.'))
 const unavailable=T('Layanan akun belum tersedia. Pengelola perlu mengaktifkan Supabase.','Account service unavailable. Supabase setup is required.')
 return `<div class="compact">${heading}<div class="panel">${user?btn('logout',T('Keluar','Sign out')):cloudError?'<p role="alert">'+T('Sesi atau database tidak dapat dimuat. Muat ulang atau masuk kembali.','Session or database unavailable. Reload or sign in again.')+'</p>'+btn('logout',T('Keluar','Sign out')):cloud?`<form id="auth"><label>Email<input type="email" name="email" autocomplete="email" required></label><label>${T('Kata sandi','Password')}<input type="password" name="password" minlength="8" required autocomplete="current-password"></label><div class="row"><button class="primary" value="signin">${T('Masuk','Sign in')}</button><button class="soft" value="signup">${T('Daftar','Sign up')}</button></div></form><hr><div class="row">${btn('github','GitHub','outline')}${btn('google','Google','outline')}</div>`:'<p role="status">'+unavailable+'</p>'}<hr>${link('paths',T('Lihat katalog','View catalog'),'accent')}</div></div>`
}
function profile(){
 return `<div class="compact">${title(user?'CLOUD':'LOCAL',page==='settings'?T('Pengaturan','Settings'):T('Mulai perjalananmu','Start your journey'))}<section class="panel"><form id="profile"><label>${T('Nama pada sertifikat','Name on certificates')}<input name="name" maxlength="42" required pattern=".*\\S.*" value="${E(p.name)}" placeholder="Nama / Name"></label>
 <label>${T('Jalur pilihan','Preferred path')}<select name="focus">${ordered.map(t=>`<option value="${t.id}" ${p.focus===t.id?'selected':''}>${E(t.display||t.name)}</option>`).join('')}</select></label>
 <label>${T('Target materi per hari','Daily lesson goal')}<select name="target">${[1,2,3].map(i=>`<option ${i===p.target?'selected':''}>${i}</option>`).join('')}</select></label>
 <button class="primary">${T('Simpan & lanjut','Save & continue')}${I('arrow')}</button></form>
 ${page==='settings'?`<hr><div class="row">${btn('theme',T('Tema','Theme'))}${btn('motion',T('Animasi','Motion')+' · '+(pref.quiet?'Off':'On'))}${btn('export',I('down')+' JSON')}${user?btn('logout',T('Keluar','Sign out')):link('login','Login','soft')}</div>`:''}</section></div>`
}
function dashboard(){
 if(!p.name)return profile()
 const focused=tracks[p.focus]||tracks[0]
 const ready=t=>!credential(t)&&modules(t)===t.lessons.length
 const examDue=ready(focused)?focused:tracks.find(ready)
 const s=stats(p),next=(p.last&&!p.completed[p.last]&&find(p.last))||focused.lessons.find(l=>!p.completed[l.id])||lessons.find(l=>!p.completed[l.id])
 return `${title(user?'CLOUD':'LOCAL',T('Halo, ','Hello, ')+E(p.name)+'!')}<div class="grid stats">${[['bolt',s.xp,'XP'],['flame',s.streak,T('Hari beruntun','Day streak')],['gem',s.gems,'Gems'],['badge',tracks.filter(t=>credential(t)).length,T('Sertifikat','Certificates')]].map(([i,v,l])=>`<section class="panel">${I(i,24)}<h2>${v}</h2>${l}</section>`).join('')}</div>
 <div class="split"><div class="panel"><small>LEVEL ${s.level} / ${['Beginner','Explorer','Builder','Developer','Specialist','Expert','Master'][Math.min(6,s.level-1)]}</small><progress max="400" value="${s.xp%400}"></progress>${examDue?`<h2>${E(examDue.display||examDue.name)}</h2>${link('exam/'+examDue.id,T('Ikuti ujian akhir','Take final exam')+I('arrow'),'primary')}`:next?`<h2>${E(L(next.title))}</h2><p>${E(tracks[next.track].display||tracks[next.track].name)}</p>${link('learn/'+next.id,T('Lanjut belajar','Continue')+I('arrow'),'primary')}`:`<h2>${T('Semua materi selesai','All lessons completed')}</h2>`}</div>
 <div class="panel"><small>${T('MISI HARI INI','DAILY QUEST')}</small><h2>${s.daily} / ${Number(p.target)||1}</h2><p>${T('Materi selesai hari ini','Lessons completed today')}</p><progress max="${Number(p.target)||1}" value="${s.daily}"></progress><div class="row">${link('rewards',I('cup')+' Rewards','soft')}${link('settings',T('Pengaturan','Settings'),'soft')}</div></div></div>
 <div class="row filters">${link('profile',I('user')+T('Profil','Profile'),'soft')}${link('careers',I('map')+T('Karier','Careers'),'soft')}${user?.app_metadata?.role==='admin'?link('admin','Admin Studio','soft'):''}${link('paths',I('map')+T('Jalur belajar','Paths'),'soft')}${link('notebook',I('book')+T('Catatan','Notes'),'soft')}${link('projects',I('branch')+T('Proyek','Projects'),'soft')}${link('certificates',I('badge')+T('Sertifikat','Certificates'),'soft')}</div>
 <section class="panel"><small>${T('AKTIVITAS 28 HARI','28-DAY ACTIVITY')}</small><div class="heat">${Array.from({length:28},(_,i)=>{let d=new Date;d.setDate(d.getDate()+i-27);return `<i title="${today(d)}" class="${p.days.includes(today(d))?'hit':''}"></i>`}).join('')}</div>${ordered.map(t=>`<div class="row spread"><span>${E(t.display||t.name)}</span><progress max="${t.lessons.length}" value="${t.lessons.filter(l=>p.completed[l.id]).length}"></progress></div>`).join('')}</section>`
}
function rewards(){
 const s=stats(p)
 return title('LEVEL '+s.level,'Rewards',s.gems+' gems · '+T('10 gems per materi baru','10 gems per new lesson'))+
 `<div class="grid">${[['code','Hello World',s.count>=1],['flame','On Fire',s.streak>=7],['cup','Summit',s.count>=lessons.length]].map(([i,t,v],j)=>`<div class="panel ${v?'won':''}">${I(v?i:'lock',32)}<h3>${t}</h3>${['1 '+T('materi','lesson'),'7 '+T('hari berturut','consecutive days'),lessons.length+' '+T('materi','lessons')][j]}</div>`).join('')}</div><h2>${T('Warna aksen','Accent colors')}</h2><div class="row">${['Aurora','Lagoon','Rose'].map((x,i)=>btn('skin:'+i,x+(p.skin===i?' ✓':!i||p.owned.includes(i)?'':' · 30 gems'),'soft')).join('')}</div>`
}
function notebook(){
 return title('DASHBOARD',T('Catatan & marka','Notes & bookmarks'))+(lessons.filter(l=>p.notes[l.id]||p.favorites.includes(l.id)).map(l=>link('learn/'+l.id,`<h3>${p.favorites.includes(l.id)?I('star'):''} ${E(L(l.title))}</h3><p>${E(p.notes[l.id])}</p>`,'panel note')).join('')||link('paths',T('Buka materi untuk menambahkan catatan','Open a lesson to add notes')+I('arrow'),'accent'))
}
function projects(){
 return title('PORTFOLIO',T('Proyek mandiri','Independent projects'),T('Simpan rancangan, hasil, dan tautan proyek.','Save your plans, findings and project links.'))+ordered.map(t=>`<details ${String(t.id)===id?'open':''}><summary>${E(t.display||t.name)}${p.projects[t.id]?' •':''}</summary><p>${E(L(t.project))}</p><div class="focus"><small>${T('SKENARIO LATIHAN','PROJECT BRIEF')}</small><p>${E(L(t.brief))}</p></div><p>${T('Tulis hasil dan alasanmu sebelum membuka pembahasan.','Record your findings and reasoning before opening the review.')}</p><textarea aria-label="${E(t.display||t.name)}" data-project="${t.id}">${E(p.projects[t.id])}</textarea><details><summary>${T('Periksa hasil proyek','Review your work')}</summary><p>${E(L(t.review))}</p></details><div class="row">${btn('readme:'+t.id,I('down')+' README.md')}${repoAnchor(p.repos[t.id])}<a class="soft" href="https://github.com/new" target="_blank" rel="noreferrer">GitHub ${I('up')}</a></div></details>`).join('')
}
function sample(c,l){
 return `<div class="cert"><div class="row spread"><b>Dev<span>Journey</span></b><svg width="9%" viewBox="0 0 54 30" stroke="white" stroke-width="4" fill="none"><path d="M3 2v26M3 15h17M20 2v26M51 4H35L29 10l19 10-5 6H27"/></svg></div>
 <div class="certTitle">Certificate of Completion</div>
 <div>This certificate is awarded to</div><strong>${c?E(c.who):T('Nama Kamu','Your Name')}</strong>
 <div>For completing the course and its final assessment</div><b>${l?E(l.name):'Programming Fundamentals'}</b><hr><div class="row spread"><div>${c?E(c.key)+' · '+E(c.date):'PREVIEW'}<br>${c&&!c.public?T('Catatan lokal · Tidak terdaftar','Local record · Unregistered'):'Issued by hemzstudio · DevJourney'}</div>${c?.public&&c.verifyUrl&&makeQR?'<img id="qr" alt="QR" hidden>':''}</div></div>`
}
function feedback(){
 return `<div class="compact">${title('HEMZSTUDIO',T('Kritik dan saran','Feedback'),cloud?T('Masukan dikirim ke pengelola DevJourney.','Feedback goes to the DevJourney team.'):T('Mode lokal menyimpan masukan di browser. Unduh salinan untuk dibagikan ke pengelola.','Local mode keeps feedback in this browser. Download a copy to share with the maintainer.'))}
 <form id="feedback" class="panel"><label>${T('Kategori','Category')}<select name="category">${['Content','Bug','UI/UX','Feature','Other'].map((x,i)=>`<option ${current?i===0?'selected':'':i===3?'selected':''} value="${x}">${[T('Koreksi materi','Content'), 'Bug','UI/UX',T('Usulan fitur','Feature'),T('Lainnya','Other')][i]}</option>`).join('')}</select></label>
 ${current?`<p>${E(L(current.title))}</p>`:''}<label>${T('Penilaian','Rating')}<select name="rating">${[5,4,3,2,1].map(i=>`<option value="${i}">${i} / 5</option>`).join('')}</select></label>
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
 if(el.id==='catalogSearch'){query=el.value;$('#courseList').innerHTML=catalogCards();return}
 if(studyInput(el))return
 if(el.id==='experiment'){$('#trace').textContent=trace(+el.value);return}
 if(el.id==='simulate'){$('#live').textContent=simulation(+el.value);return}
 if(el.id==='demoRange'){$('#num').textContent=el.value;$('#sum').textContent=(el.value*20)+' XP';return}
 if(el.id==='note')p.notes[id]=el.value
 else if(el.id==='answer')p.drafts[id]=el.value
 else if(el.id==='play')p.drafts[playMode]=el.value
 else if(el.dataset.project)p.projects[el.dataset.project]=el.value
 else return
 if(!user)return
 write(key,p)
 clearTimeout(input.timer)
 input.timer=setTimeout(save,350)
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
  if(await handleForm(form,values))return
  if(form.id==='profile'){
   const focus=+values.focus
   if(!values.name.trim())return
   if(focus!==p.focus)p.last=''
   Object.assign(p,{name:values.name.trim(),focus,target:+values.target});save()
   const back=intended();sessionStorage.removeItem('dj:next');go(back&&back!=='onboarding'?back:'dashboard')
  }else if(form.id==='auth'){
   sessionStorage.removeItem('dj:oauth')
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
 if(await processAction(op,arg,target))return
 switch(op){
 case 'retrySync':$('#syncStatus').hidden=true;save();break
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
   if(+arg>=1&&!p.checks[id])return show(T('Selesaikan cek pemahaman.','Complete the knowledge check first.'))
   if(arg==='2'&&!p.proof[id])return show(T('Lulus lab terlebih dahulu.','Pass the lab first.'))
   stage=p.stage[id]=+arg;save();render();window.scrollTo(0,0);break
 case 'hint':if(l.module){modal('<h2>'+T('Petunjuk','Hint')+'</h2><p>'+E(L(l.hint))+'</p>');break}modal(`<small>DEVJOURNEY</small><h2>${T('Petunjuk','Hint')}</h2><p>${E(L(l.hint))}</p><pre>${E(l.example)}</pre>`);break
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
    p.labs[id]=true;p.proof[id]=l.tests?$('#answer').value:l.options[+$('input[name=lab]:checked').value];stamp();save()
    $('#unlocked').innerHTML=`<p class="good">${T('Lab lulus. Saatnya kuis.','Lab passed. Quiz unlocked.')}</p>`+btn('stage:2',T('Buka kuis','Open quiz')+I('arrow'),'primary')
   }
   break
 }
 case 'grade':{gradeModule(l);break}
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
 case 'github': case 'google':{
   sessionStorage.setItem('dj:oauth',op)
   const {error}=await cloud.auth.signInWithOAuth({provider:op,options:{scopes:op==='github'?'read:user user:email':undefined,redirectTo:location.origin+'/login'}})
   if(error)throw error;break
 }
 case 'logout':sessionStorage.removeItem('dj:oauth');sessionStorage.removeItem('dj:next');githubToken=null;save();await queue;subscription?.unsubscribe();const signedOut=await cloud.auth.signOut({scope:'local'});if(signedOut.error){location.reload();return}root.replaceChildren();location.replace('/');break
 case 'tickets':{
   const {data,error}=await cloud.from('feedback').select('*').order('created_at',{ascending:false}).limit(80)
   if(error)throw error
   $('#tickets').innerHTML=data.map(t=>`<article class="panel"><small>${E(t.category)} / ${E(t.lesson)} / ${Number(t.rating)} / ${E(t.status)}</small><p>${E(t.message)}</p><p>${E(t.email)}</p>${t.status==='open'?btn('resolve:'+t.id,'Resolve'):''}</article>`).join('')||T('Tidak ada tiket yang dapat diakses.','No accessible tickets.')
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

function careerList(inside=false){
 return `<section class="careers"><small>CAREER ROADMAP / 08</small><h2>${T('Kamu ingin jadi apa?','Where do you want to go?')}</h2><p>${T('Pilih satu profesi untuk melihat urutan kursus. Progres yang sudah kamu capai berlaku di semua jalur.','Pick a role to see the recommended course sequence. Progress carries across paths.')}</p>
 <div class="grid tracks">${careers.map(([slug,name,icon,list],i)=>link('career/'+slug,`<div class="row spread">${I(icon,26)}${I('up',18)}</div><h3>${name}</h3><span>${list.length} ${T('kursus','courses')} · ${list.reduce((s,n)=>s+tracks[n].lessons.length,0)} ${T('modul','modules')}</span>`,'panel job tone'+(i%4))).join('')}</div></section>`
}
function careerDetail(){
 const item=careers.find(x=>x[0]===id)
 if(!item)return missing()
 const [,name,icon,list,project]=item
 const complete=list.filter(i=>credential(tracks[i])).length
 return link('careers',I('back')+' Career Roadmap','accent')+title('CAREER ROADMAP',name,T('Ikuti urutan ini jika baru mulai. Setiap kursus dapat dibuka secara mandiri.','New here? Start at the top. You can also open any course directly.'))+
 `<div class="split wide"><div class="route">${list.map((i,k)=>{
 const t=tracks[i]
 return link('path/'+i,`<b>${credential(t)?I('check'):k+1}</b><div><h3>${E(t.display||t.name)}</h3><span>${L(t.desc)}</span><small>${modules(t)}/${t.lessons.length} ${T('modul','modules')}${t.course?'':' · ±'+t.lessons.length*25+' '+T('menit','min')}</small></div>${I('right')}`,'panel step')}).join('')}</div>
 <aside class="panel sticky">${I(icon,34)}<h3>${complete} / ${list.length} ${T('kursus','courses')}</h3><progress max="${list.length}" value="${complete}"></progress><hr><small>PORTFOLIO</small><p>${L(project)}</p>${link('projects/'+list.at(-1),T('Buka jurnal proyek','Open project journal')+I('arrow'),'accent')}</aside></div>`
}
let query=''
function catalog(){
 const groups=[['all',T('Semua','All')],['dev','Development'],['cyber',T('Sistem & keamanan','Systems & security')]]
 return title('DEVJOURNEY / '+tracks.length,T('Katalog kursus','Course catalog'),T('Pelajari satu bidang dalam satu waktu. Setiap kursus memiliki ujian akhir dan satu sertifikat.','Focus on one subject at a time. Each course has one final exam and one certificate.'))+`<div class="row filters">${groups.map(([k,v])=>btn('filter:'+k,v,k===filter?'primary':'soft')).join('')}${link('careers','Career Roadmap '+I('arrow'),'accent')}</div><input id="catalogSearch" type="search" aria-label="${T('Cari kursus','Search courses')}" placeholder="${T('Cari kursus atau topik…','Search courses or topics…')}" value="${E(query)}"><div class="grid tracks" id="courseList">${catalogCards()}</div>`
}
function catalogCards(){
 const security=[5,6,7,8,9,12,13,21,22,23,26,27]
 const search=query.trim().toLowerCase()
 const matches=ordered.filter(t=>(filter==='all'||security.includes(t.id)===(filter==='cyber'))&&
  [t.name,t.display,t.desc,t.course?.id,...t.lessons.map(l=>l.title)].join(' ').toLowerCase().includes(search))
 return cards(matches.map(t=>t.id))||'<p role="status">'+T('Kursus tidak ditemukan.','No courses found.')+'</p>'
}
function syllabus(t){
 return `<div class="syllabus">${t.lessons.map((l,i)=>link('learn/'+l.id,`<b>${p.completed[l.id]?I('check',16):i+1}</b><span>${E(L(l.title))}</span>`,'step '+(current?.id===l.id?'next':'')+(p.completed[l.id]?' passed':''))).join('')}</div>`
}
function roadmap(){
 const t=tracks[id]
 if(!t?.lessons)return missing()
 const total=t.lessons.length,count=modules(t)
 return link('paths',I('back')+T('Katalog kursus','Catalog'),'accent')+title(T('KURSUS','COURSE'),E(t.display||t.name),t.course?E(T(t.course.intro,t.course.introEn)):L(t.desc))+
 `<div class="split wide"><div class="panel"><small>${T('SILABUS','SYLLABUS')} · ${total} ${T('MODUL','MODULES')}${t.course?'':' · ±'+25*total+' MIN'}</small><p>${T('Setiap modul berisi pembahasan kasus, cek pemahaman, praktikum dan ujian modul. Ulangi bagian yang belum dikuasai tanpa batas.','Each module contains a case study, knowledge check, lab and module exam. Repeat as often as you need.')}</p>${t.course?.prerequisites.length?'<div class="focus"><small>'+T('PRASYARAT YANG DISARANKAN','RECOMMENDED PREREQUISITES')+'</small>'+t.course.prerequisites.map(x=>{const item=tracks.find(v=>v.course?.id===x);return link('path/'+item.id,E(item.display||item.name),'accent')}).join('')+'</div>':''}${syllabus(t)}<hr>${link('exam/'+id,I(count===total?'cup':'lock')+T('Ujian akhir','Final exam'),'soft')}</div>
 <aside class="panel"><small>${T('PROGRES','PROGRESS')}</small><h2>${count} / ${total}</h2><progress value="${count}" max="${total}"></progress>${credential(t)?link('certificate/'+id,I('badge')+T('Sertifikat','Certificate'),'primary'):count===total?link('exam/'+id,T('Ikuti ujian','Take exam'),'primary'):link('learn/'+t.lessons.find(l=>!p.completed[l.id]).id,T('Lanjut belajar','Continue learning')+I('arrow'),'primary')}
 <hr><small>${T('PROYEK MANDIRI','PERSONAL PROJECT')}</small><p>${E(L(t.project))}</p>${link('projects/'+id,T('Jurnal proyek','Project journal'),'accent')}</aside></div>`
}
function learn(){
 const l=current
 if(!l)return missing()
 const t=tracks[l.track],w=l.work
 const labels=[T('Pelajaran','Lesson'),'Lab',T('Ujian modul','Module exam')]
 let body=`<small>${T('MODUL','MODULE')} ${l.index+1} / ${t.lessons.length}　 ·　 ${E(t.display||t.name)}</small><h2>${E(L(l.title))}</h2>`
 if(l.module)body+=studyBody(l)
 else if(stage===0){
  const parts=L(w.body).split('~')
  body+=`<p class="lead">${E(parts.shift())}</p><div class="focus"><small>${T('TUJUAN PRAKTIK','PRACTICE GOAL')}</small><p>${E(L(l.task))}</p></div>
  <h3>${T('Memahami konsep','Understand the concept')}</h3><p>${E(L(l.concept))}</p><p>${E(parts.shift())}</p>
  <h3>${T('Contoh untuk ditelusuri','Worked example')}</h3><pre>${E(l.example)}</pre>
  ${interactive(l)}${experiment()}${beginner(l)}
  ${parts.map(x=>`<p>${E(x)}</p>`).join('')}
  <form id="knowledge" class="focus"><small>KNOWLEDGE CHECK</small><p>${E(L(w.check.prompt))}</p><label>${T('Jawaban singkat (ID atau EN)','Short answer (EN or ID)')}<input name="value" maxlength="80" required autocomplete="off" value="${E(p.checks[id]||'')}"></label><button class="soft">${T('Cek jawaban','Check answer')}</button><div id="explain" role="status">${p.checks[id]?T('Tuntas','Complete'):''}</div></form>
  <details><summary>${T('Referensi dan versi','Source and version')}</summary><a class="accent" href="${l.source}" target="_blank" rel="noreferrer">${E(new URL(l.source).hostname)} ${I('up',16)}</a><p>${T('Ulasan pengajar independen masih diperlukan.','Independent educator review pending.')}</p></details>
  <div id="afterCheck">${p.checks[id]?btn('stage:1',T('Masuk lab','Start lab')+I('arrow'),'primary'):''}</div>`
 }else if(stage===1){
  body+=`<small>${l.tests?'JAVASCRIPT':T('SIMULASI','SIMULATION')}</small><p>${E(L(l.task))}</p>${l.tests?`<textarea class="editor" aria-label="JavaScript" spellcheck="false" id="answer">${E(p.drafts[id]??l.options)}</textarea><p>${T('Untuk penilaian terverifikasi gunakan fungsi solve sederhana, operator dasar, Math.max atau for…of.','For verified grading use a simple solve function, basic operators, Math.max or for…of.')}</p>`:`<pre>${E(l.example)}</pre>${choices(l.options,'lab')}`}
  <div class="row">${btn('test',I('play',16)+T('Periksa','Check'),'primary')}${btn('hint',T('Petunjuk','Hint'))}${l.tests?btn('reset','Reset'):''}</div><div id="result" role="status"></div><div id="unlocked">${p.proof[id]?btn('stage:2',T('Ujian modul','Module exam')+I('arrow'),'primary'):''}</div>`
 }else{
  body+=`<p>${E(L(l.question))}</p>${choices(l.answers,'quiz')}${btn('grade',T('Periksa jawaban','Check answer'),'primary')}<div id="result" role="status"></div>${p.completed[id]?nextStep(l):''}`
 }
 return link('path/'+l.track,I('back')+t.name,'accent')+`<div class="row filters">${labels.map((label,i)=>btn('stage:'+i,(i+1)+'. '+label,i===stage?'primary':'soft')).join('')}</div>
 <div class="split wide"><article class="panel prose">${body}</article><aside><section class="panel"><small>${T('ISI KURSUS','COURSE OUTLINE')}</small>${syllabus(t)}${link('exam/'+t.id,T('Ujian akhir','Final exam')+' '+I('right'),'accent')}</section>
 <section class="panel"><div class="row spread"><small>${T('CATATAN','NOTES')}</small>${btn('fav',I('star',20),p.favorites.includes(id)?'selected plain':'plain',T('Tandai','Bookmark'))}</div><textarea id="note" aria-label="Notes" placeholder="${T('Tulis catatan…','Write a note…')}">${E(p.notes[id])}</textarea><span>${T('Tersimpan otomatis','Autosaved')}</span></section>
 <section class="panel"><h3>${I('spark')} Journey AI</h3>${btn('hint',T('Petunjuk mandiri','Study hint'))}${user?`<form id="ai"><label>${T('Tanya Gemini tanpa data pribadi','Ask Gemini without personal data')}<textarea name="question" required maxlength="800"></textarea></label><button class="soft">${T('Kirim','Send')}</button></form><p id="reply"></p>`:''}</section>
 ${link('feedback/'+id,T('Laporkan kesalahan materi','Report an issue'),'accent')}</aside></div>`
}
// Each imported course uses the same learner profile, lesson tabs and awards as the original tracks.
function importStudyProgress(){
 let changed=false
 for(const t of tracks){
  if(!t.course||p.importedCourses?.[t.id])continue
  const old=read('v21:'+key+':'+t.course.id,null)
  if(!old||typeof old!=='object')continue
  p.importedCourses??={}
  p.importedCourses[t.id]=true
  changed=true
  for(const l of t.lessons){
   const m=l.module,a=old.records?.[m.id]
   const note=old.notes?.[m.id]
   if(typeof note==='string'&&note&&!p.notes[l.id])p.notes[l.id]=note
   for(const part of m.lessons)if(Array.isArray(old.read)&&old.read.includes(part.id))p.readParts[part.id]=true
   if(!a||typeof a.check!=='string'||typeof a.lab!=='string'||p.completed[l.id])continue
   if(!m.quiz.every(q=>typeof a[q.id]==='string'))continue
   p.checks[l.id]=a.check
   p.proof[l.id]=a.lab
   p.labs[l.id]=true
   p.responses[l.id]=a
   p.completed[l.id]=true
   // The earlier learning center did not record module completion dates.
   p.done[l.id]??={date:null}
   for(const part of m.lessons)p.readParts[part.id]=true
  }
  if(!p.awards[t.id]&&old.records?.final&&modules(t)===t.lessons.length&&typeof old.earned==='string'){
   const who=typeof old.name==='string'&&old.name.trim()?old.name.trim():p.name
   p.awards[t.id]={key:'LOCAL-'+t.course.id,date:old.earned,who,answers:old.records.final}
   if(!p.name&&who)p.name=who
  }
 }
 if(changed)save()
}
function studySimulation(m){
 const kind=m.id
 if(kind==='MOD-CS-101-M01'){
  const steps=['Fetch','Decode','Execute','Writeback']
  const notes=T(['PC menunjuk instruksi ADD.','Unit kontrol membaca operasi dan operand.','ALU menjumlahkan 5 dan 3.','Register tujuan menyimpan 8.'],['PC points to ADD.','Control unit reads the opcode and operands.','ALU adds 5 and 3.','Destination register stores 8.'])
  return '<section class="focus"><h3>'+T('Siklus CPU','CPU cycle')+'</h3>'+steps.map((s,i)=>'<details><summary>'+s+'</summary><p>'+notes[i]+'</p></details>').join('')+'<h3>'+T('Konversi satu byte','One-byte conversion')+'</h3><div class="bits">'+Array.from({length:8},(_,i)=>'<label>'+2**(7-i)+'<input type="checkbox" aria-label="Bit '+(7-i)+'" data-bit="'+2**(7-i)+'" '+(42&2**(7-i)?'checked':'')+'></label>').join('')+'</div><output id="bits">00101010 = 42 = 0x2A</output></section>'
 }
 if(kind==='MOD-CS-101-M03')return '<section class="focus"><h3>Boolean</h3><div class="row"><label>A <input type="checkbox" id="boolA"></label><label>B <input type="checkbox" id="boolB"></label></div><pre id="truth">AND = false\nOR = false\nNOT A = true</pre></section>'
 const mode={'MOD-NET-101-M02':'cidr','MOD-CS-101-M04':'growth','MOD-SOC-203-M04':'precision'}[kind]
 if(!mode)return ''
 const cidr=mode==='cidr',n=cidr?26:42
 const label=cidr?'IPv4 CIDR':mode==='growth'?T('Pertumbuhan algoritma','Algorithm growth'):T('Alert relevan dari 100','Relevant alerts out of 100')
 return '<section class="focus"><label>'+label+'<input type="range" data-sim="'+mode+'" min="'+(cidr?24:1)+'" max="'+(cidr?30:100)+'" value="'+n+'"></label><pre id="simOut">'+studyTrace(mode,n)+'</pre></section>'
}
function studyTrace(mode,n){
 if(mode==='cidr')return '/'+n+' · '+(2**(32-n)-2)+' '+T('host konvensional','conventional hosts')
 if(mode==='precision')return T('Presisi','Precision')+' = '+n+'%'
 return 'n = '+n+'\nlog₂(n) ≈ '+Math.log2(n).toFixed(2)+'\nn² = '+n*n
}
function studyInput(el){
 if(el.hasAttribute('data-bit')){
  const n=Array.from(root.querySelectorAll('[data-bit]:checked')).reduce((n,x)=>n+Number(x.dataset.bit),0)
  $('#bits').textContent=n.toString(2).padStart(8,'0')+' = '+n+' = 0x'+n.toString(16).toUpperCase().padStart(2,'0')
 }else if(el.id==='boolA'||el.id==='boolB'){
  const a=$('#boolA').checked,b=$('#boolB').checked
  $('#truth').textContent='AND = '+(a&&b)+'\nOR = '+(a||b)+'\nNOT A = '+!a
 }else if(el.dataset.sim)$('#simOut').textContent=studyTrace(el.dataset.sim,+el.value)
 else if(el.dataset.part&&current?.module){
  p.readParts[el.dataset.part]=el.checked
  $('#knowledge button').disabled=!current.module.lessons.every(x=>p.readParts[x.id])
  write(key,p);clearTimeout(input.timer);input.timer=setTimeout(save,500)
 }else return false
 return true
}
function questionFields(questions,answers={}){
 return questions.map((q,i)=>{
  const prompt=pref.lang==='en'&&q.en?q.en:q.prompt
  const controls=q.options.length?q.options.map((opt,j)=>{
   const value='ABCD'[j]
   return `<label class="answer"><input type="radio" required name="${E(q.id)}" value="${value}" ${answers[q.id]===value?'checked':''}><span>${opt}</span></label>`
  }).join(''):`<input aria-label="${T('Jawaban','Answer')} ${i+1}" required maxlength="240" name="${E(q.id)}" autocomplete="off" value="${E(answers[q.id]||'')}">`
  return `<fieldset class="study-question"><legend>${i+1}. ${prompt}</legend>${controls}</fieldset>`
 }).join('')
}
function beginner(l){
 const g=l.guide
 if(!g)return ''
 return `<section class="reading"><h3>${E(g.title)}</h3>${g.concept}${g.example}<div class="focus"><p>${E(g.question)}</p><details><summary>${T('Lihat pembahasan','Show explanation')}</summary><p>${E(g.why)}</p></details></div></section>`
}
function studyBody(l){
 const m=l.module,en=pref.lang==='en'
 const short=(q,name,value)=>`<p>${E(en&&q.en?q.en:q.prompt)}</p><label>${T('Jawaban singkat (ID atau EN)','Short answer (EN or ID)')}<input required name="${name}" maxlength="240" autocomplete="off" value="${E(value||'')}"></label>`
 if(stage===0){
  const read=m.lessons.every(x=>p.readParts[x.id])
  return `<p class="lead">${E(en?m.noteEn:m.note)}</p>
   <div class="focus"><small>${T('TUJUAN PRAKTIK','PRACTICE GOAL')}</small><p>${E(en?m.exercise.en:m.exercise.prompt)}</p></div>
   ${en?'<p>Some readings and assessments are available in Indonesian only.</p>':''}
   ${beginner(l)}
   ${m.lessons.map((part,i)=>`<section class="reading"><h3>${m.lessons.length>1?(i+1)+'. ':''}${E(part.title.replace(/[*\x60]/g,''))}</h3>${part.body}<label class="answer"><input type="checkbox" data-part="${E(part.id)}" ${p.readParts[part.id]?'checked':''}>${T('Selesai membaca','Mark as read')}</label></section>`).join('')}
   ${m.worked.map(w=>`<section class="reading"><h3>${T('Contoh','Example')} · ${E(en?w.titleEn:w.title)}</h3>${en?w.bodyEn:w.body}${w.source?.startsWith('https://')?'<a class="accent" target="_blank" rel="noreferrer" href="'+E(w.source)+'">'+T('Sumber contoh','Example source')+'</a>':''}</section>`).join('')}
   ${studySimulation(m)}
   <form id="knowledge" class="focus" data-study="check"><small>KNOWLEDGE CHECK</small>${short(m.check,'check',p.checks[id])}
   <p>${T('Tandai setiap bacaan sebelum memeriksa jawaban.','Mark each reading complete before checking your answer.')}</p>
   <button class="soft" ${read?'':'disabled'}>${T('Cek jawaban','Check answer')}</button><div id="explain" role="status"></div></form>
   <details><summary>${T('Referensi dan versi','Source and version')}</summary><a href="${E(l.source)}" rel="noreferrer" target="_blank" class="accent">${E(new URL(l.source).hostname)} ${I('up',16)}</a><p>${T('Materi dalam peninjauan pengajar.','Educator review pending.')}</p></details>
   <div id="afterCheck">${p.checks[id]?btn('stage:1',T('Masuk lab','Start lab')+I('arrow'),'primary'):''}</div>`
 }
 if(stage===1)return `<div class="reading">${m.lab}</div><div class="row">${link('playground','Playground '+I('arrow'),'soft')}${btn('hint',T('Petunjuk','Hint'))}</div>
  <form class="focus" data-study="lab">${short(m.exercise,'lab',p.proof[id])}<button class="primary">${T('Periksa','Check')}</button><div id="result" role="status"></div></form>
  <div id="unlocked">${p.proof[id]?btn('stage:2',T('Buka kuis','Open quiz')+I('arrow'),'primary'):''}</div>`
 return `<form data-study="quiz">${questionFields(m.quiz,p.responses[id])}<button class="primary">${T('Periksa jawaban','Check answer')}</button><div id="result" role="status"></div></form>${p.completed[id]?nextStep(l):''}`
}
function studyExam(t){
 const c=t.course
 return link('path/'+id,I('back')+E(t.name),'accent')+title('FINAL EXAM',E(t.name),c.final.length+' '+T('soal · Ambang lulus','questions · Pass mark')+' '+c.pass+'%')+
 (modules(t)!==t.lessons.length?'<p>'+T('Selesaikan semua modul dahulu.','Complete all modules first.')+'</p>'+syllabus(t):
 `<form id="final" class="panel prose" data-study="final">${questionFields(c.final)}<label>${T('Nama di sertifikat','Certificate name')}<input name="name" maxlength="42" required value="${E(p.name)}"></label><button class="primary">${T('Nilai ujian','Grade exam')}</button><div id="review" role="status"></div></form>`)
}
async function gradeStudy(form,v){
 const phase=form.dataset.study,final=phase==='final',l=current,t=tracks[final?id:l.track]
 const section=final?'final':l.module.id
 if(final&&(!v.name.trim()||modules(t)!==t.lessons.length))return
 if(phase==='check'&&!l.module.lessons.every(x=>p.readParts[x.id]))return
 const {name,...values}=v
 const answers=phase==='quiz'?{...values,check:p.checks[id],lab:p.proof[id]}:values
 const res=await fetch('/api/academy',{method:'POST',headers:{...await authenticated(),'Content-Type':'application/json'},body:JSON.stringify({course:t.course.id,section,phase,answers})})
 if(res.status===401){location.replace('/login');return}
 if(!res.ok)throw Error(T('Penilaian tidak tersedia. Coba lagi.','Grading unavailable. Try again.'))
 const {passed,score,feedback}=await res.json()
 if(!form.isConnected)return
 const out=form.querySelector('[role=status]')
 out.innerHTML=feedback.map((f,i)=>'<p>'+(feedback.length>1?(i+1)+'. ':'')+(f.correct?I('check',16):I('book',16))+' '+E(f.why)+'</p>').join('')
 if(final){
  p.attempts[id]={date:today(),score}
  if(passed&&!p.awards[id]){
   p.awards[id]={key:'LOCAL-'+crypto.randomUUID().slice(0,8).toUpperCase(),date:today(),who:name.trim(),answers,score}
   if(!p.name)p.name=name.trim()
   stamp()
  }
  save()
  out.innerHTML='<h2>'+score+'% · '+(passed?T('Lulus','Passed'):T('Coba lagi','Try again'))+'</h2>'+out.innerHTML+(passed?link('certificate/'+id,T('Buka sertifikat','View certificate'),'primary'):'')
  out.scrollIntoView({block:'start'})
  return
 }
 if(!passed){
  out.insertAdjacentHTML('afterbegin','<p>'+T('Belum tepat. Coba lagi.','Not quite. Try again.')+'</p>')
  return
 }
 if(phase==='check'){
  p.checks[id]=answers.check
  $('#afterCheck').innerHTML=btn('stage:1',T('Masuk lab','Start lab')+I('arrow'),'primary')
 }else if(phase==='lab'){
  p.proof[id]=answers.lab;p.labs[id]=true
  $('#unlocked').innerHTML=btn('stage:2',T('Buka kuis','Open quiz')+I('arrow'),'primary')
 }else{
  const first=!p.done[id]
  p.responses[id]=answers;p.completed[id]=today()
  finish(p,id)
  modal(`<div class="win">${I('check',44)}<h2>${T('Modul tuntas','Module complete')}</h2><p>${first?'+100 XP · +10 gems':T('Progres diperbarui','Progress updated')}</p>${nextStep(l)}</div>`)
 }
 stamp();save()
}

function experiment(){
 const config={
 '8-0':[T('Tujuan dari 10.1.2.8/24','Destination from 10.1.2.8/24'),['10.1.2.30','10.1.3.30','10.1.20.30']],
 '8-1':[T('Waktu permintaan','Request time'),['09:00','09:01','09:02','09:03','09:04','09:05']],
 '8-2':[T('Bukti terakhir','Last observation'),['DNS error','TCP timeout','TLS error','HTTP 404','HTTP 503']],
 '9-0':[T('Kolom pencarian','Search field'),['principal','username','normalized.user']],
 '9-1':[T('Filter per akun dan waktu','Filter by account and time'),['A · [12:00, 12:05)','A · [12:05, 12:10)','B · [12:00, 12:05)','B · [12:05, 12:10)']],
 '10-0':[T('Hubungkan dengan student_id','Join on student_id'),['7','8']],
 '10-1':['WHERE',['score >= 75','score < 75','score IS NULL','score IS NOT NULL']],
 '10-2':['GROUP BY class',['COUNT(*)','COUNT(score)','AVG(score)']]
 }[id]
 if(!config)return ''
 return `<section class="focus"><small>${T('COBA UBAH SATU HAL','CHANGE ONE VARIABLE')}</small><label>${config[0]}<select id="experiment">${config[1].map((s,i)=>`<option value="${i}">${E(s)}</option>`).join('')}</select></label><pre id="trace" aria-live="polite">${E(trace(0))}</pre></section>`
}
function trace(i){
 switch(id){
 case '8-0':return (i?'10.1.2.8 → 10.1.2.1 → … → 10.1.'+(i===1?3:20)+'.30':'10.1.2.8 → 10.1.2.30')+'\n'+(i?T('Prefiks berbeda. Gunakan gateway bila tidak ada rute lebih spesifik.','Different prefix. Use the gateway unless a more specific route exists.'):T('Prefiks sama. Kirim lewat jaringan lokal.','Same prefix. Deliver locally.'))
 case '8-1':return i<5?'192.0.2.8 · '+(300-i*60)+' s\n'+T('Alamat masih tersimpan di cache.','Cached address is still fresh.'):T('TTL habis. Jika diminta lagi, resolver dapat mengambil 192.0.2.9.','TTL expired. A fresh lookup can return 192.0.2.9.')
 case '8-2':return [T('Belum mendapat alamat tujuan.','No destination address yet.'),T('Alamat ditemukan. Koneksi belum terbentuk.','Resolved the address. Connection not established.'),T('TCP berhasil. Negosiasi TLS gagal.','TCP succeeded. TLS negotiation failed.'),T('HTTP menjawab. Periksa alamat halaman.','HTTP answered. Review the resource path.'),T('HTTP menjawab. Layanan sementara tidak tersedia.','HTTP answered. Service temporarily unavailable.')][i]
 case '9-0':return ['Mail → sari','Portal → sari','Mail → sari\nPortal → sari'][i]+'\n'+T('Jumlah event','Event count')+' = '+(i===2?2:1)
 case '9-1':{
  const start=i%2*5,who=i<2?'A':'B'
  const rows=[[0,'A'],[2,'B'],[4,'A'],[5,'A']].filter(([m,a])=>a===who&&m>=start&&m<start+5)
  return [...rows.map(([m,a])=>'12:0'+m+' · '+a),T('Jumlah event','Event count')+' = '+rows.length].join('\n')
 }
 case '10-0':return i?'8 · Ana → course_id 3':'7 · Ana → '+T('tidak ada pendaftaran','no registrations')
 case '10-1':{
  const rows=[[7,80],[8,null],[9,72]].filter(([,v])=>[v!==null&&v>=75,v!==null&&v<75,v===null,v!==null][i])
  return rows.map(([k,v])=>'id '+k+' · score '+(v??'NULL')).join('\n')
 }
 case '10-2':return ['A → 3\nB → 1','A → 2\nB → 1','A → (80 + 90) / 2 = 85\nB → 75'][i]
 }
}

function interactive(l){
 const flows={'8-0':['Laptop','Gateway','Server'],'8-1':['09:00 · 300 s','09:03 · 120 s','09:05 · 0 s'],'8-2':['DNS','TCP','TLS','HTTP'],'6-1':['09:10 WIB','02:10 UTC','02:14 UTC'],'5-7':['14:00','14:05','14:12'],'14-0':['Working tree','Index','Commit'],'0-2':['0','+8','−3','+2','= 7'],'1-2':['app','produk','baru','page.tsx']}
 const seq=flows[l.id]
 if(l.id==='0-0'||l.id==='9-2'||l.id==='5-2'){
 const [max,n,label]=l.id==='0-0'?[10,3,T('Jumlah barang','Item count')]:l.id==='9-2'?[20,12,T('Alert relevan dari 20','Relevant alerts out of 20')]:[120,72,T('Durasi pemulihan (menit)','Recovery time (minutes)')]
 return `<div class="focus"><label>${label}<input type="range" id="simulate" min="0" max="${max}" value="${n}"></label><output id="live">${simulation(n)}</output></div>`
 }
 return seq?`<div class="flow">${seq.map(x=>`<b>${x}</b>`).join(I('arrow',15))}</div>`:''
}
function simulation(n){return id==='0-0'?`${n} × Rp4.000 = Rp${(n*4000).toLocaleString('id-ID')}`:id==='9-2'?`${n} / 20 = ${n*5}%`:`${n} − 60 = ${n-60} min`}
function nextStep(l){
 const t=tracks[l.track],next=t.lessons.find(x=>!p.completed[x.id])
 return `<p>${next?link('learn/'+next.id,T('Lanjut','Continue')+' · '+E(L(next.title))+I('right'),'accent'):link('exam/'+t.id,T('Ujian akhir','Final exam')+I('arrow'),'primary')}</p>`
}
function gradeModule(l){
 if(!p.proof[id]||!p.checks[id])return
 if($('input[name=quiz]:checked')?.value!=='0'){
  $('#result').textContent=T('Belum tepat. Baca lagi bagian ini. ','Review this part. ')+L(l.concept);return
 }
 const first=!p.done[id]
 p.responses[id]=l.answers[0]
 p.completed[id]=today()
 finish(p,id);stamp();save()
 modal(`<div class="win">${I('check',44)}<h2>${T('Modul tuntas','Module complete')}</h2><p>${first?'+100 XP · +10 gems':T('Progres diperbarui','Progress updated')}</p>${nextStep(l)}</div>`)
}
function exam(){
 const t=tracks[id]
 if(!t?.lessons)return missing()
 if(t.course)return studyExam(t)
 const ready=modules(t)===t.lessons.length
 return link('path/'+id,I('back')+t.name,'accent')+title('FINAL EXAM',t.name,T('Nilai kelulusan 80%. Setiap soal menguji satu modul. Kamu bisa mengulang ujian tanpa biaya.','Pass at 80%. Each question covers a different module. Retakes are free.'))+
 (!ready?`<p>${T('Selesaikan semua modul dahulu.','Complete all modules first.')}</p>${syllabus(t)}`:
 `<form id="final" class="panel prose">${t.lessons.map((l,i)=>`<label>${i+1}. ${E(L(l.work.exam.prompt))}<input autocomplete="off" name="${l.id}" maxlength="90" required></label>`).join('')}
 <label>${T('Nama di sertifikat','Certificate name')}<input name="name" required maxlength="42" value="${E(p.name)}"></label>
 <button class="primary">${T('Nilai ujian','Grade exam')}</button><div id="review" role="status"></div></form>`)
}
function certificates(){
 const list=tracks.filter(credential)
 return title('AURORA TECHNOLOGY',T('Sertifikat kursus','Course certificates'),T('Satu sertifikat untuk setiap kursus yang lulus. Catatan lokal bersifat pribadi.','One certificate for each passed course. Local records are private.'))+
 `<div class="row filters">${link('verify',I('shield')+T('Verifikasi ID','Verify ID'),'soft')}</div>`+
 (list.length?`<div class="grid">${list.map(t=>link('certificate/'+t.id,`${I('badge',32)}<h3>${E(t.display||t.name)}</h3>${E(credential(t).date)}`,'panel')).join('')}</div>`:`<div class="split">${sample()}<div><h2>${T('Mulai dari satu kursus','Start with one course')}</h2>${link('paths',T('Pilih kursus','Choose course'),'primary')}</div></div>`)
}
function certificate(){
 const t=tracks[id]
 if(!t?.lessons||!credential(t))return certificates()
 const c=credential(t),url=c.verifyUrl
 if(!c.who&&p.name&&!c.public)c.who=p.name
 if(c.revoked)return title('HEMZSTUDIO',T('Sertifikat dicabut','Revoked credential'))
 return `<div class="award">${sample(c,t)}<p>${T('Bukti penyelesaian kursus internal hemzstudio. Tidak terakreditasi.','Internal completion record issued by hemzstudio. Not accredited.')}</p>
 <div class="row">${btn('print',I('down')+T('Cetak / PDF','Print / PDF'),'primary')}${c.public&&url?link('verify/'+c.key,T('Verifikasi','Verify'),'soft')+`<a class="soft" target="_blank" rel="noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}">LinkedIn ${I('up',16)}</a>`:link('dashboard',T('Dasbor','Dashboard'),'soft')}</div>
 ${!c.who?'<form class="panel" id="awardName"><label>'+T('Nama di sertifikat','Certificate name')+'<input name="name" required maxlength="42"></label><button class="primary">'+T('Simpan','Save')+'</button></form>':''}
 ${!c.public?`<p>${T('Versi lokal tidak memiliki QR publik. Penerbitan publik memerlukan akun, validasi server dan situs HTTPS yang dapat dijangkau.','Local records have no public QR. Publication requires an account, server validation and reachable HTTPS hosting.')}</p>${user?`<form class="panel" id="issue"><label><input type="checkbox" name="allow" required> ${T('Saya setuju nama, kursus, ID dan tanggal dapat dibaca siapa pun yang memiliki tautan. Nilai tetap privat.','I agree that my name, course, ID and date will be visible to anyone with the link. Scores remain private.')}</label><button class="primary">${T('Validasi dan terbitkan','Validate and issue')}</button></form>`:''}`:''}</div>`
}
async function qr(){
 const img=$('#qr')
 if(!img||!makeQR)return
 try{img.src=await makeQR(credential(tracks[id]).verifyUrl);await img.decode();img.hidden=false}catch{show(T('QR gagal dimuat. Gunakan ID.','QR unavailable. Use ID.'))}
}
function verification(){
 return title('HEMZSTUDIO / DEVJOURNEY',T('Verifikasi sertifikat','Certificate verification'))+
 `<form class="panel compact" id="lookup"><label>Credential ID<input required maxlength="48" name="key" value="${E(id)}" placeholder="DJ-…"></label><button class="primary">${T('Periksa','Verify')}</button><div id="validity" role="status"></div></form>`
}
async function verify(){
 const box=$('#validity')
 if(local){box.textContent=T('Verifikasi hanya di situs penerbit.','Use the issuer website.');return}
 box.textContent=T('Memeriksa…','Checking…')
 try{
  const r=await fetch('/api/awards?id='+encodeURIComponent(id),{cache:'no-store'})
  if(r.status===404){box.textContent=T('ID tidak ditemukan.','ID not found.');return}
  if(r.status===410){box.textContent=T('Sertifikat dicabut.','Certificate revoked.');return}
  if(!r.ok)throw Error()
  const c=await r.json()
  box.innerHTML=`<hr><h2 class="good">${I('shield',29)} ${T('Terverifikasi','Verified')}</h2><h3>${E(c.who)}</h3><p>${E(c.title)}</p><small>${E(c.key)} · ${E(c.date)}</small><p>${Number(c.modules)}/${Number(c.modules)} ${T('modul selesai · Ujian akhir lulus','modules completed · Passed final exam')}</p><p>${T('Bukti belajar mandiri, tanpa akreditasi industri.','Self-study credential without industry accreditation.')}</p>`
 }catch{box.textContent=T('Registri tidak tersedia. Status belum dapat dipastikan.','Registry unavailable. Status unknown.')}
}
async function loadRegistry(){
 if(!user)return
 try{
  const r=await fetch('/api/awards',{headers:await authenticated(),cache:'no-store'})
  if(r.ok)registry=(await r.json()).map(c=>({...c,public:true}))
 }catch{registry=[]}
}
async function handleForm(form,v){
 if(form.dataset.study){await gradeStudy(form,v);return true}
 if(form.id==='knowledge'){
  let correct=match(v.value,current.work.check.key)
  if(correct){
   p.checks[id]=v.value;stamp();save()
   $('#afterCheck').innerHTML=btn('stage:1',T('Masuk lab','Start lab')+I('arrow'),'primary')
  }
  $('#explain').textContent=correct?T('Tepat. Lanjutkan ke lab.','Correct. Continue to the lab.'):T('Belum tepat. ','Try again. ')+L(current.work.guide)
  return true
 }
 if(form.id==='final'){
  const t=tracks[id]
  if(!v.name.trim()||modules(t)!==t.lessons.length)return true
  const valid=t.lessons.map(l=>match(v[l.id],l.work.exam.key,l.id)),score=Math.floor(100*valid.filter(Boolean).length/valid.length)
  p.attempts[id]={date:today(),score}
  if(score>=80&&!p.awards[id]){
    p.awards[id]={public:false,key:'LOCAL-'+crypto.randomUUID().slice(0,8).toUpperCase(),date:today(),who:v.name.trim(),answers:v,score}
    if(!p.name)p.name=v.name.trim()
    stamp()
  }
  save()
  $('#review').innerHTML=`<h2>${score}% · ${score>=80?T('Lulus','Passed'):T('Coba lagi','Try again')}</h2>`+t.lessons.map((l,i)=>`<p>${valid[i]?I('check'):I('book')} ${link('learn/'+l.id,E(L(l.title)),'accent')}<br>${E(L(l.work.why))}</p>`).join('')+(score>=80?link('certificate/'+id,T('Buka sertifikat','View certificate'),'primary'):'')
  $('#review').scrollIntoView({block:'start'})
  return true
 }
 if(form.id==='awardName'&&p.awards[id]&&v.name.trim()){p.awards[id].who=v.name.trim();save();render(true);return true}
 if(form.id==='issue'&&user&&v.allow){
   const t=tracks[id],a=p.awards[id],course=t.id
   const records=t.course?{...Object.fromEntries(t.lessons.map(l=>[l.module.id,p.responses[l.id]])),final:a.answers}:t.lessons.map(l=>({check:p.checks[l.id],lab:p.proof[l.id],quiz:p.responses[l.id],exam:a.answers[l.id]}))
   const res=await fetch('/api/awards',{method:'POST',headers:{...await authenticated(),'Content-Type':'application/json'},body:JSON.stringify({course,records,name:a.who||p.name,consent:true})})
   if(!res.ok)show(res.status===422?T('Bukti belum lolos. Periksa kembali lab dan jawaban.','Check your labs and answers.'):T('Penerbitan belum tersedia. Periksa konfigurasi server dan HTTPS.','Issuance unavailable. Check HTTPS and server settings.'))
   else{await loadRegistry();render(true)}
   return true
 }
 if(form.id==='lookup'){go('verify/'+encodeURIComponent(v.key.trim().toUpperCase()));return true}
 if(form.id==='repo'){
  if(!/^[a-z\d-]{1,39}\/[a-z\d_.-]{1,100}$/i.test(v.repo)||v.repo.includes('..'))return true
  p.repos[v.course]=v.repo;save();render(true);return true
 }
 return false
}
function calendar(entries,green=false){
 const end=new Date(),start=new Date(end)
 start.setDate(end.getDate()-364)
 const days=[]
 for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){
   const key=today(d),n=Number(entries[key])||0
   days.push(`<i class="h${Math.max(0,Math.min(4,Math.ceil(n)))}" title="${key} · ${n}"></i>`)
 }
 return `<div class="calendar ${green?'git':''}"><div style="--offset:${(start.getDay()+6)%7+1}">${days.join('')}</div></div><div class="row spread"><small>${today(start)}</small><span>${T('Sedikit','Less')} ░ ▒ ▓ ${T('Banyak','More')}</span><small>${today(end)}</small></div>`
}
function learner(){
 const daily={}
 for(const d of p.days)daily[d]=1
 for(const d of Object.values(p.done))if(d.date)daily[d.date]=(daily[d.date]||0)+1
 return title('DEVJOURNEY',E(p.name||T('Pelajar','Learner')))+`<div class="row">${link('dashboard',T('Dasbor','Dashboard'),'soft')}${link('settings',T('Pengaturan','Settings'),'soft')}${user?btn('shareProfile',p.shared?T('Tarik publikasi','Unpublish'):T('Publikasikan profil','Publish profile')):''}${p.shared&&user?link('member/'+user.id,T('Lihat publik','Public view'),'accent')+'<p>'+T('Tarik publikasi dan terbitkan kembali untuk membagikan perubahan.','Unpublish and publish again to share changes.')+'</p>':''}</div>
 <section class="panel activity"><h3>${T('Aktivitas belajar','Study activity')}</h3><p>${T('Satu poin per hari aktif ditambah modul baru yang selesai.','One point per active day plus newly finished modules.')}</p>${calendar(daily)}</section>
 <section class="panel activity"><h3>GitHub ${p.github?' · @'+E(p.github.login):''}</h3>${p.github?calendar(p.github.days,true)+`<p>${T('Sinkronisasi terakhir','Last sync')} · ${E(p.github.date)}</p><div class="row">${p.github.repos.map(repo=>repoAnchor(repo)).join('')}</div>`:`<p>${T('Hubungkan akun untuk melihat kontribusi GitHub. Kalender hanya muncul setelah data berhasil dimuat.','Connect to show your GitHub contributions. The calendar appears after a successful sync.')}</p>`}
 <div class="row">${cloud?user?btn('sync',T('Sinkronkan','Sync'))+btn('connect',T('Hubungkan GitHub','Connect GitHub')):link('login',T('Masuk dengan GitHub','Sign in with GitHub'),'soft'):T('OAuth tersedia pada server dengan Supabase.','OAuth requires a Supabase server.')}</div></section>
 <section class="panel activity"><h3>${T('Proyek pilihan','Pinned projects')}</h3><div class="row">${Object.entries(p.repos).map(([i,r])=>repoAnchor(r)+btn('unpin:'+Number(i),T('Lepas','Unpin'))).join('')}</div><p>${T('Hubungkan repository milikmu. Buat commit di GitHub setelah meninjau perubahan.','Link a repository you control. Commit on GitHub after reviewing your changes.')}</p>
 <form id="repo"><select name="course" aria-label="Course">${ordered.map(t=>`<option value="${t.id}" ${p.focus===t.id?'selected':''}>${E(t.display||t.name)}</option>`).join('')}</select><input name="repo" required placeholder="owner/repository" aria-label="Repository"><button class="soft">${T('Sematkan','Pin')}</button></form>
 ${link('projects',T('Jurnal & README','Journal & README'),'accent')}</section>`
}
function repoAnchor(repo){
 return typeof repo==='string'&&/^[a-z\d-]{1,39}\/[a-z\d_.-]{1,100}$/i.test(repo)&&!repo.includes('..')?`<a class="soft" href="https://github.com/${repo}" target="_blank" rel="noreferrer">${I('branch',15)}${E(repo)}</a>`:''
}
async function syncGitHub(){
 const {data}=await cloud.auth.getSession()
 const token=githubToken
 const identity=data.session?.user?.identities?.find(i=>i.provider==='github')
 if(!token||!identity||data.session.user.id!==user.id)return false
 const res=await fetch('https://api.github.com/graphql',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({query:`query { viewer { databaseId login contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionCount } } } } repositories(first:6,privacy:PUBLIC,ownerAffiliations:[OWNER],orderBy:{field:UPDATED_AT,direction:DESC}){ nodes{nameWithOwner} } } }`})})
 const v=(await res.json())?.data?.viewer
 if(!res.ok||!v?.contributionsCollection?.contributionCalendar||!v.databaseId||String(v.databaseId)!==String(identity.id))return false
 const days={}
 for(const w of v.contributionsCollection.contributionCalendar.weeks)for(const d of w.contributionDays)days[d.date]=d.contributionCount
 p.github={login:v.login,repos:v.repositories.nodes.map(x=>x.nameWithOwner),date:today(),days}
 save();return true
}
function publicProfile(){return `<section id="member" class="panel">…</section>`}
async function member(){
 const el=$('#member')
 if(!cloud||!/^[\da-f-]{36}$/i.test(id)){el.textContent=T('Profil tidak tersedia','Profile unavailable');return}
 const {data}=await cloud.from('public_profiles').select('name,repos').eq('id',id).maybeSingle()
 el.innerHTML=data?`<h1>${E(data.name)}</h1><div class="row">${data.repos.map(repoAnchor).join('')}</div>`:T('Profil privat atau tidak tersedia','Private or unavailable')
}
async function processAction(op,arg,target){
 if(op==='unpin'){
  delete p.repos[arg];save();render(true);return true
 }
 if(op==='shareProfile'&&user){
  if(!p.shared&&!confirm(T('Publikasikan nama dan tautan proyek yang disematkan?','Make name and pinned repository links public?')))return true
  const table=cloud.from('public_profiles')
  const {error}=await(p.shared?table.delete().eq('id',user.id):table.upsert({id:user.id,name:p.name,repos:Object.values(p.repos)}))
  if(error)throw error
  p.shared=!p.shared;save();render(true);return true
 }
 if(op==='sync'){
  if(await syncGitHub())render(true)
  else show(T('Masuk ulang dengan GitHub untuk menyegarkan izin.','Sign in again using GitHub to refresh access.'))
  return true
 }
 if(op==='connect'){
  sessionStorage.setItem('dj:oauth','github')
  const {error}=await cloud.auth.linkIdentity({provider:'github',options:{scopes:'read:user user:email',redirectTo:location.origin+'/login'}})
  if(error)throw error
  return true
 }
 if(op==='readme'){
  const t=tracks[arg],anchor=document.createElement('a')
  const text='# '+t.name+'\n\n'+L(t.project)+'\n\n'+L(t.brief)+'\n\n'+(p.projects[arg]||'')+'\n'
  anchor.href=URL.createObjectURL(new Blob([text],{type:'text/markdown'}))
  anchor.download='README.md';anchor.click();setTimeout(()=>URL.revokeObjectURL(anchor.href),2000);return true
 }
 return false
}
 const views={careers:careerList,career:careerDetail,profile:learner,member:publicProfile,exam:exam,paths:catalog,journey:catalog,path:roadmap,learn:learn,playground:playground,login:login,onboarding:profile,settings:profile,dashboard:dashboard,certificates:certificates,certificate:certificate,feedback:feedback,about:about,notebook:notebook,projects:projects,verify:verification,rewards:rewards,admin:admin}
 const events=new AbortController(),options={signal:events.signal}
 root.addEventListener('click',click,options)
 root.addEventListener('submit',submit,options)
 root.addEventListener('input',input,options)
 root.addEventListener('pointermove',e=>{
  if(page||pref.quiet||e.pointerType==='touch')return
  const land=$('.terrain')
  if(land)land.style.transform=`translate(${(e.clientX/innerWidth-.5)*12}px,${(e.clientY/innerHeight-.5)*9}px)`
 },options)
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&input.timer){clearTimeout(input.timer);input.timer=null;save()}},options)
 window.addEventListener(local?'hashchange':'popstate',navigate,options)
 let subscription
 async function boot(){
  if(location.pathname==='/login'){
   const next=new URLSearchParams(location.search).get('next')
   if(next)sessionStorage.setItem('dj:next',next.replace(/^\//,''))
  }
  if(cloud){
   try{
    const {data:{session}}=await cloud.auth.getSession()
    if(session){
     const r=await fetch('/api/learning',{headers:{Authorization:'Bearer '+session.access_token},cache:'no-store'})
     if(!r.ok)throw Error('session')
     const data=await r.json()
     if(data.id!==session.user.id||closed)throw Error('identity')
     const res=await cloud.from('journeys').select('state').eq('id',data.id).maybeSingle()
     if(res.error)throw res.error
     if(!res.data){
      const created=await cloud.from('journeys').insert({id:data.id,state:blank()})
      if(created.error)throw created.error
     }
     if(closed)return
     key=data.id;user={id:data.id,app_metadata:{role:data.admin?'admin':'student'}}
     p={...blank(),...res.data?.state}
     for(const t of data.tracks)Object.assign(tracks[t.id],t)
     lessons.splice(0,lessons.length,...tracks.flatMap(t=>t.lessons))
     if(sessionStorage.getItem('dj:oauth')==='github')githubToken=session.provider_token
     sessionStorage.removeItem('dj:oauth')
    }
   }catch{cloudError=true}
  }
  if(closed)return
  if(user){
   subscription=cloud.auth.onAuthStateChange((event,session)=>{
    if(!closed&&(!session||session.user.id!==key)){root.replaceChildren();location.replace('/login')}
   }).data.subscription
   window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()},options)
   p.readParts??={}
   importStudyProgress()
   await loadRegistry()
   if(githubToken)await syncGitHub().catch(()=>false)
  }
  if(closed)return
  if(user&&['/login','/register'].includes(location.pathname)){
   const back=intended()
   if(p.name)sessionStorage.removeItem('dj:next')
   history.replaceState({},'','/'+(p.name?back||'dashboard':'onboarding'))
  }
  navigate()
 }
 boot().catch(()=>{root.textContent='Gagal memuat akun. Silakan muat ulang.'})
 return ()=>{closed=true;subscription?.unsubscribe();events.abort();clearTimeout(input.timer);clearTimeout(toastTimer)}
}

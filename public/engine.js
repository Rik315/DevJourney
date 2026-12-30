window.engine = (function engine(){
 const today=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 const blank=()=>({name:'',focus:0,last:'',done:{},labs:{},notes:{},projects:{},drafts:{},favorites:[],days:[],owned:[],skin:0,target:1})
 function stats(p){
  const count=Object.keys(p.done).length
  let streak=0,d=new Date()
  if(!p.days.includes(today(d))) d.setDate(d.getDate()-1)
  while(p.days.includes(today(d))){streak++;d.setDate(d.getDate()-1)}
  const xp=count*100
  return {count,streak,xp,level:1+Math.floor(xp/400),gems:count*10-p.owned.length*30,daily:Object.values(p.done).filter(c=>c.date===today()).length}
 }
 function finish(p,id){
  if(!p.name||!p.labs[id]||p.done[id])return false
  let date=today()
  p.done[id]={date,who:p.name,key:'DJ-'+crypto.randomUUID().slice(0,13).toUpperCase()}
  if(!p.days.includes(date))p.days.push(date)
  return true
 }
 const escape=(str='')=>String(str).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
 // User JavaScript runs in a disposable worker within an opaque-origin iframe.
 function isolated(){
  onmessage=e=>{
   if(e.source!==parent)return
   const worker=new Worker(URL.createObjectURL(new Blob([e.data],{type:'text/javascript'})))
   let replied=false
   function end(data){if(replied)return;replied=true;worker.terminate();parent.postMessage(data,'*')}
   worker.onmessage=m=>end(m.data)
   worker.onerror=m=>end({error:m.message||'Syntax error'})
   setTimeout(()=>end({error:'Timeout (2s)'}),2000)
  }
 }
 function run(code,tests){
  return new Promise(resolve=>{
   const frame=document.createElement('iframe')
   frame.hidden=true
   frame.sandbox='allow-scripts'
   const stop=data=>{
    window.removeEventListener('message',listen)
    clearTimeout(timer)
    frame.remove()
    resolve(data)
   }
   const timer=setTimeout(()=>stop({error:'Runtime unavailable'}),5000)
   function listen(e){
    if(e.source!==frame.contentWindow)return
    const m=e.data
    if(typeof m?.error==='string')return stop({error:m.error.slice(0,300)})
    if(Array.isArray(m?.output))stop({output:m.output.slice(0,80).map(x=>String(x).slice(0,900))})
   }
   const program=`const log=[];
console.log=(...a)=>{if(log.length<80)log.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ').slice(0,900))};
try{
${code}
${tests?'postMessage({output:'+JSON.stringify(tests.map(t=>t[0]))+'.map(x=>JSON.stringify(solve(x)))})':'postMessage({output:log})'}
}catch(e){postMessage({error:String(e)})}`
   window.addEventListener('message',listen)
   frame.onload=()=>frame.contentWindow.postMessage(program,'*')
   frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:; connect-src 'none'"><script>(${isolated.toString()})()<\/script>`
   document.body.appendChild(frame)
  })
 }
 return {today,blank,stats,finish,escape,run}
})()

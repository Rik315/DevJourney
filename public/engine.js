window.engine = (function engine(){
 const today=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
 const blank=()=>({name:'',focus:0,last:'',done:{},labs:{},notes:{},projects:{},drafts:{},favorites:[],days:[],owned:[],skin:0,target:1,stage:{},checks:{},proof:{},completed:{},responses:{},awards:{},attempts:{},repos:{}})
 function stats(p){
  const count=Object.keys(p.done).length
  let streak=0,d=new Date()
  if(!p.days.includes(today(d))) d.setDate(d.getDate()-1)
  while(p.days.includes(today(d))){streak++;d.setDate(d.getDate()-1)}
  const xp=count*100
  return {count,streak,xp,level:1+Math.floor(xp/400),gems:count*10-p.owned.length*30,daily:Object.values(p.done).filter(c=>c.date===today()).length}
 }
 function finish(p,id){
  if(!p.labs[id]||p.done[id])return false
  let date=today()
  p.done[id]={date}
  if(!p.days.includes(date))p.days.push(date)
  return true
 }
 const escape=(str='')=>String(str).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
 // User JavaScript runs in a disposable worker within an opaque-origin iframe.
 function isolated(python){
  onmessage=e=>{
   if(e.source!==parent)return
   const worker=new Worker(URL.createObjectURL(new Blob([e.data],{type:'text/javascript'})),{type:'classic'})
   let replied=false
   function end(data){if(replied)return;replied=true;worker.terminate();parent.postMessage(data,'*')}
   worker.onmessage=m=>end(m.data)
   worker.onerror=m=>end({error:m.message||'Syntax error'})
   setTimeout(()=>end({error:'Timeout'}),python?45000:2000)
  }
 }
 function run(code,tests,python=false){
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
   const timer=setTimeout(()=>stop({error:'Runtime unavailable'}),python?47000:5000)
   function listen(e){
    if(e.source!==frame.contentWindow)return
    const m=e.data
    if(typeof m?.error==='string')return stop({error:m.error.slice(0,300)})
    if(Array.isArray(m?.output))stop({output:m.output.slice(0,80).map(x=>String(x).slice(0,900))})
   }
   const cdn=python && /^https?:$/.test(location.protocol)?location.origin+'/runtime/':'https://cdn.jsdelivr.net/pyodide/v0.28.3/full/'
   const program=python?`(async function(){
const output=[]
function write(s){if(output.length<80)output.push(String(s).slice(0,900))}
try{
 importScripts("${cdn}pyodide.js")
 const py=await self.loadPyodide({indexURL:"${cdn}",stdout:write,stderr:write})
 await py.runPythonAsync(${JSON.stringify(code)})
 postMessage({output})
}catch(e){postMessage({error:String(e).slice(-300)})}
})()`:`const log=[];
console.log=(...a)=>{if(log.length<80)log.push(a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ').slice(0,900))};
try{
${code}
${tests?'postMessage({output:'+JSON.stringify(tests.map(t=>t[0]))+'.map(x=>JSON.stringify(solve(x)))})':'postMessage({output:log})'}
}catch(e){postMessage({error:String(e)})}`
   window.addEventListener('message',listen)
   frame.onload=()=>frame.contentWindow.postMessage(program,'*')
   frame.srcdoc=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob: ${python?cdn+" 'unsafe-eval'":''}; worker-src blob:; connect-src ${python?cdn:"'none'"}"><script>(${isolated.toString()})(${python})<\/script>`
   document.body.appendChild(frame)
  })
 }
 return {today,blank,stats,finish,escape,run}
})()


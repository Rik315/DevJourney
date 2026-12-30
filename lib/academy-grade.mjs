import catalog from '../curriculum/catalog.mjs'
import keys from '../curriculum/answers.json' with {type:'json'}
export const courses=catalog
const norm=s=>typeof s==='string'?s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' '):''
export function grade(course,section,answers,phase=undefined){
 const c=courses.find(x=>x.id===course)
 const m=c?.modules.find(x=>x.id===section)
 if(!c||(!m&&section!=='final'))return null
 if(phase!==undefined&&!(m?['check','lab','quiz']:['final']).includes(phase))return null
 const single=phase==='check'||phase==='lab'
 const questions=section==='final'?c.final:single?[phase==='check'?m.check:m.exercise]:[m.check,m.exercise,...m.quiz]
 const rubric=keys[course]?.[section==='final'?'final':section.slice(-3)]
 if(!questions||!rubric||!answers||typeof answers!=='object'||Array.isArray(answers)||Object.keys(answers).length!==questions.length||questions.some(q=>!Object.hasOwn(answers,q.id)||typeof answers[q.id]!=='string'||answers[q.id].length>240))return null
 const feedback=questions.map(q=>{
  const entry=rubric[q.id]
  const answer=Object.hasOwn(answers,q.id)?answers[q.id]:null
  if(!entry||typeof answer!=='string'||answer.length>240)return {id:q.id,correct:false}
  const correct=entry.answer.split('~').some(a=>norm(a)===norm(answer))
  return {id:q.id,correct,why:entry.why}
 })
 const score=Math.floor(feedback.filter(x=>x.correct).length*100/questions.length)
 const passed=single?feedback[0].correct:section==='final'?score>=c.pass:feedback.slice(0,2).every(x=>x.correct)&&feedback.slice(2).filter(x=>x.correct).length>=Math.ceil(m.quiz.length*.8)
 return phase==='quiz'?{score,passed,feedback:feedback.slice(2)}:{score,passed,feedback}
}
export function assessAcademy(course,records){
 const c=courses.find(x=>x.id===course)
 if(!c||!records||typeof records!=='object')return null
 if(!c.modules.every(m=>grade(c.id,m.id,records[m.id])?.passed))return null
 const result=grade(c.id,'final',records.final)
 return result?.passed?{score:result.score,modules:c.modules.length}:null
}

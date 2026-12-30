import {test} from 'node:test'
import assert from 'node:assert/strict'
import {courses,grade,assessAcademy} from '../lib/academy-grade.mjs'
import keys from '../curriculum/answers.json' with {type:'json'}
const solution=(c,s)=>Object.fromEntries(Object.entries(keys[c.id][s]).map(([k,v])=>[k,v.answer.split('~')[0]]))
test('15 courses, stable IDs, valid links, matching rubrics and full course completion',()=>{
 assert.equal(courses.length,15)
 assert.equal(courses.reduce((n,c)=>n+c.modules.length,0),58)
 assert.equal(new Set(courses.map(c=>c.number)).size,15)
 for(const c of courses){
  assert.ok(c.number>=15&&c.number<=29)
  assert.ok(c.prerequisites.every(id=>courses.some(x=>x.id===id)))
  const proof={}
  for(const m of c.modules){
   assert.ok(m.lessons.every(l=>l.title&&l.body.length>30))
   proof[m.id]=solution(c,m.id.slice(-3))
   assert.equal(grade(c.id,m.id,proof[m.id])?.score,100,m.id)
  }
  proof.final=solution(c,'final')
  assert.equal(grade(c.id,'final',proof.final)?.score,100,c.id)
  assert.deepEqual(assessAcademy(c.id,proof),{score:100,modules:c.modules.length})
  const incomplete={...proof};delete incomplete[c.modules[0].id]
  assert.equal(assessAcademy(c.id,incomplete),null)
  const invalid={...proof,[c.modules[0].id]:{...proof[c.modules[0].id],lab:'incorrect'}}
  assert.equal(assessAcademy(c.id,invalid),null)
 }
})
test('grading rejects malformed and unknown sections and invalid proof',()=>{
 const c=courses[0],m=c.modules[0]
 assert.equal(grade(c.id,m.id,{}),null)
 assert.equal(grade(c.id,'unknown',{}),null)
 assert.equal(grade('constructor','final',{}),null)
 assert.equal(grade(c.id,m.id,[]),null)
 assert.equal(assessAcademy(c.id,{final:solution(c,'final')}),null)
 const wrong=Object.fromEntries(c.final.map(q=>[q.id,'invalid']))
 assert.equal(grade(c.id,'final',wrong).passed,false)
})
test('stage checks cannot substitute for full module evidence',()=>{
 for(const c of courses)for(const m of c.modules){
  const answer=solution(c,m.id.slice(-3))
  const check={check:answer.check},lab={lab:answer.lab}
  assert.equal(grade(c.id,m.id,check,'check').passed,true)
  assert.equal(grade(c.id,m.id,lab,'lab').passed,true)
  assert.equal(grade(c.id,m.id,check,'quiz'),null)
  assert.equal(grade(c.id,m.id,lab),null)
  assert.equal(grade(c.id,m.id,answer,'quiz').passed,true)
  assert.equal(grade(c.id,m.id,{...answer,lab:'invalid'},'quiz').passed,false)
  assert.equal(grade(c.id,'final',lab,'lab'),null)
 }
})
import {matches} from '../lib/match.mjs'
test('allow equivalent answers and mixed case in text fields, preserve meaning and option IDs',()=>{
 for(const [input,key] of [[' KeRaHaSiaAn ','C'],['CONFIDENTIALITY','C'],['Integritas','I'],['INTEGRITY','I'],['PEMULIHAN','recover'],['kerentanan','vulnerability'],['jaringan','network'],['  Belah   Ketupat ','diamond~belah ketupat'],['nO','tidak~no'],['YA','ya~yes'],['TaMu','Guest']])assert.ok(matches(input,key))
 assert.ok(matches('TaUtAn','a','1-0'))
 assert.equal(matches('tautan','A'),false)
 assert.ok(matches('dUa','2'))
 assert.ok(matches('TWO','2'))
 assert.equal(matches('integrity','C'),false)
 assert.equal(matches('kerahasiaan','A'),false)
 assert.equal(matches('',''),false)
 const id='CRS-CYB-101',section='MOD-CYB-101-M01'
 assert.ok(grade(id,section,{check:'InTeGrItAs'},'check').passed)
 assert.ok(grade(id,section,{lab:'PeMuLiHaN'},'lab').passed)
 assert.equal(grade(id,section,{lab:'deteksi'},'lab').passed,false)
})
import guides from '../curriculum/guides.json' with {type:'json'}
test('beginner lessons contain a scenario, worked example and self-check',()=>{
 assert.equal(Object.keys(guides).length,104)
 for(const c of courses)for(const [index,m] of c.modules.entries()){
  const guide=guides[c.number+'-'+index]
  assert.ok(guide?.title&&guide.concept&&guide.example&&guide.question&&guide.why,m.id)
  assert.ok(Object.values(guide).join(' ').split(/\s+/).length>=70,m.id)
 }
})

test('case and surrounding spaces do not affect course results or final verification',()=>{
 for(const c of courses){
  const evidence={}
  for(const m of [...c.modules,{id:'final'}]){
   const row=solution(c,m.id==='final'?'final':m.id.slice(-3))
   for(const id in row)row[id]=' '+[...row[id]].map((ch,i)=>i%2?ch.toLowerCase():ch.toUpperCase()).join('')+' '
   evidence[m.id]=row
   assert.equal(grade(c.id,m.id,row).score,100,m.id)
  }
  assert.equal(assessAcademy(c.id,evidence).score,100,c.id)
 }
 assert.ok(matches('Tautan','a','MOD-WEB-102-M01'))
 assert.equal(matches('Tautan','A','MOD-GIT-101-M01'),false)
})

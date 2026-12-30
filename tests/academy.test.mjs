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

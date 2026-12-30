import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const context = vm.createContext({window:{},crypto:globalThis.crypto})
for (const name of ['courses','academy','workshops','engine','art','app']) {
  vm.runInContext(fs.readFileSync(new URL((['courses','academy','workshops'].includes(name)?'../curriculum/legacy/':'../public/')+name+'.js',import.meta.url),'utf8'),context)
}
const {tracks,engine,art}=context.window
const lessons=tracks.flatMap(t=>t.lessons)
test('curriculum integrity',()=>{
 assert.equal(tracks.length,15)
 assert.equal(new Set(lessons.map(x=>x.id)).size,46)
 for(const l of lessons){
  assert.ok(l.source.startsWith('https://'))
  assert.ok(l.concept.includes('|')&&l.hint.includes('|'))
  assert.equal(l.answers.length,3)
 }
 assert.ok(art.scene().includes('class="trail"'))
})
test('require lab and award once',()=>{
 const p=engine.blank()
 p.name='Learner'
 for(const {id} of lessons){
  assert.equal(engine.finish(p,id),false)
  p.labs[id]=true
  assert.equal(engine.finish(p,id),true)
  assert.equal(engine.finish(p,id),false)
 }
 const s=engine.stats(p)
 assert.equal(s.xp,4600)
 assert.equal(s.gems,460)
 assert.equal(s.streak,1)
 assert.equal(s.daily,46)
})
test('programming labs contain executable cases',()=>{
 const solutions={'0-0':n=>n*20,'0-1':n=>n>=80,'0-2':ns=>ns.reduce((x,y)=>x+y,0),'4-2':n=>Math.max(0,n)}
 for(const l of lessons.filter(l=>l.tests)){
  for(const [input,expected] of l.tests)assert.equal(solutions[l.id](input),expected)
 }
})
test('escape saved text',()=>assert.equal(engine.escape('<br>'),'&lt;br&gt;'))

import {assess} from '../lib/grading.mjs'
test('all server rubrics accept model answers and require complete records',()=>{
 const code={
 '0-0':'function solve(n){return n*20}',
 '0-1':'function solve(n){return n>=80}',
 '0-2':'function solve(items){ let total=0; for(const x of items){total+=x} return total }',
 '4-2':'function solve(stock){return Math.max(stock,0)}'
 }
 for(const t of tracks){
  const records=t.lessons.map(l=>({check:l.work.check.key,lab:code[l.id]||l.options[0],quiz:l.answers[0],exam:l.work.exam.key}))
  assert.equal(assess(t,records)?.score,100,t.name)
  assert.equal(assess(t,records.slice(1)),null)
  for(const k of ['check','lab','quiz']){
   const edited=structuredClone(records)
   edited[0][k]=''
   assert.equal(assess(t,edited),null)
  }
  for(const r of records)r.exam=''
  assert.equal(assess(t,records),null)
 }
})
test('all module references and workshop sections are present',()=>{
 for(const l of lessons){
   assert.ok(new URL(l.source).protocol==='https:')
   assert.ok(l.work.body.split('|').every(s=>s.split('~').length>=3))
   assert.ok(l.work.check.prompt.includes('|')&&l.work.exam.prompt.includes('|'))
 }
 for(const path of context.window.careers){
   assert.equal(new Set(path[3]).size,path[3].length)
   assert.ok(path[3].every(i=>tracks[i]))
 }
})


test('every project and guided check has an Indonesian and English version',()=>{
 for(const t of tracks){
  for(const text of [t.brief,t.review,...t.lessons.map(l=>l.work.guide)]){
    assert.equal(text.split('|').length,2)
    assert.ok(text.split('|').every(s=>s.trim().length>=20))
  }
 }
})
test('eight-module cybersecurity exam requires at least seven correct answers',()=>{
 const t=tracks[5]
 const records=t.lessons.map(l=>({check:l.work.check.key,lab:l.options[0],quiz:l.answers[0],exam:l.work.exam.key}))
 records[0].exam='?'
 assert.deepEqual(assess(t,records),{score:87,modules:8})
 records[1].exam='?'
 assert.equal(assess(t,records),null)
})

test('credential verification also recognizes bilingual CIA answers',()=>{
 const t=tracks[5]
 const records=t.lessons.map(l=>({check:l.work.check.key,lab:l.options[0],quiz:l.answers[0],exam:l.work.exam.key}))
 records[0].check=' kerahasiaan '
 records[0].exam='INTEGRITY'
 assert.equal(assess(t,records)?.score,100)
})

import guides from '../curriculum/guides.json' with {type:'json'}
test('each original module has a guided beginner exercise',()=>{
 for(const l of lessons){
  const g=guides[l.id]
  assert.ok(g?.title&&g.concept&&g.example&&g.question&&g.why,l.id)
  assert.ok(Object.values(g).join(' ').split(/\s+/).length>=70,l.id)
 }
})

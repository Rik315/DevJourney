import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const context = vm.createContext({window:{},crypto:globalThis.crypto})
for (const name of ['courses','engine','art','app']) {
  vm.runInContext(fs.readFileSync(new URL('../public/'+name+'.js',import.meta.url),'utf8'),context)
}
const {tracks,engine,art}=context.window
const lessons=tracks.flatMap(t=>t.lessons)
test('curriculum integrity',()=>{
 assert.equal(tracks.length,8)
 assert.equal(new Set(lessons.map(x=>x.id)).size,24)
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
 assert.equal(s.xp,2400)
 assert.equal(s.gems,240)
 assert.equal(s.streak,1)
 assert.equal(s.daily,24)
})
test('programming labs contain executable cases',()=>{
 const solutions={'0-0':n=>n*20,'0-1':n=>n>=80,'0-2':ns=>ns.reduce((x,y)=>x+y,0),'4-2':n=>Math.max(0,n)}
 for(const l of lessons.filter(l=>l.tests)){
  for(const [input,expected] of l.tests)assert.equal(solutions[l.id](input),expected)
 }
})
test('escape saved text',()=>assert.equal(engine.escape('<br>'),'&lt;br&gt;'))

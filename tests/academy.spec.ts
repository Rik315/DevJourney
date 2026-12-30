import {test} from './signed'
import {expect,type Page} from '@playwright/test'
import keys from '../curriculum/answers.json'
import c from '../curriculum/courses/CRS-CS-101.json'
import web from '../curriculum/courses/CRS-WEB-101.json'
type Key=Record<string,{answer:string}>
const answerSet=(section:Key)=>Object.fromEntries(Object.entries(section).map(([id,row])=>[id,row.answer.split('~')[0]]))
async function solve(page:Page,section:Key){
 const answers=answerSet(section)
 for(const field of await page.locator('.study-question').all()){
  const first=field.locator('input').first()
  const id=(await first.getAttribute('name'))!
  if(await first.getAttribute('type')==='radio')await field.locator('input[value="'+answers[id]+'"]').check()
  else await first.fill(answers[id])
 }
}
test('single catalog, search, filters, existing shell, old module URLs and stage gates',async({page})=>{
 test.setTimeout(60000)
 await page.goto('/academy')
 await expect(page).toHaveURL(/\/paths$/)
 await expect(page.locator('.card')).toHaveCount(30)
 await expect(page.locator('a[href^="/academy"]')).toHaveCount(0)
 await page.fill('#catalogSearch','SIEM')
 await expect(page.locator('#courseList a[href="/path/9"]')).toBeVisible()
 await expect(page.locator('#courseList a[href="/path/26"]')).toBeVisible()
 await page.click('[data-do="filter:dev"]')
 await expect(page.locator('.card')).toHaveCount(0)
 await page.fill('#catalogSearch','Computer Science')
 await page.click('.card[href="/path/15"]')
 await page.click('.syllabus a[href="/learn/15-0"]')
 await expect(page.locator('.prose')).toContainText('Arsitektur Von Neumann')
 await expect(page.locator('#knowledge button')).toBeDisabled()
 await page.click('[data-do="stage:2"]')
 await expect(page.locator('#notice')).toBeVisible()
 await page.goto('/academy/'+c.id+'/'+c.modules[0].id)
 await expect(page).toHaveURL(/\/learn\/15-0$/)
 await page.check('[data-bit="1"]')
 await expect(page.locator('#bits')).toContainText('43')
 for(const box of await page.locator('[data-part]').all())await box.check()
 await page.fill('#note','CPU notes')
 await page.fill('#knowledge input','SSD')
 await page.click('#knowledge button')
 await expect(page.locator('#explain')).toContainText('Belum tepat')
 await page.fill('#knowledge input','RAM')
 await page.click('#knowledge button')
 await page.click('#afterCheck button')
 await page.fill('[name=lab]','45')
 await page.click('form[data-study=lab] button')
 await page.click('#unlocked button')
 await solve(page,keys['CRS-CS-101'].M01)
 await page.click('form[data-study=quiz] button')
 await expect(page.locator('dialog')).toContainText('+100 XP')
 await page.goto('/notebook')
 await expect(page.locator('a[href="/learn/15-0"]')).toContainText('CPU notes')
 await page.goto('/academy/'+c.id+'/final')
 await expect(page).toHaveURL(/\/exam\/15$/)
 await expect(page.locator('main')).toContainText('Selesaikan semua modul dahulu')
 await page.goto('/academy/'+c.id+'/certificate')
 await expect(page).toHaveURL(/\/certificate\/15$/)
 await expect(page.locator('.cert strong')).toHaveText('Nama Kamu')
})
test('import same-profile records once, complete a new course and display it alongside existing awards',async({page})=>{
 await page.request.post('http://127.0.0.1:54329/reset',{data:{name:'Rik',notes:{'0-0':'existing'},awards:{0:{date:'2026-01-01',who:'Rik',key:'LOCAL-0'}}}})
 const first=answerSet(keys['CRS-WEB-101'].M01)
 await page.addInitScript(({web,first})=>{
  if(localStorage.getItem('seeded'))return
  localStorage.setItem('seeded','1')

  localStorage.setItem('dj:v21:mock:'+web.id,JSON.stringify({records:{[web.modules[0].id]:first},notes:{[web.modules[0].id]:'Imported'}}))
 },{web,first})
 await page.goto('/academy/'+web.id)
 await expect(page).toHaveURL(/\/path\/19$/)
 await expect(page.locator('.syllabus .passed')).toHaveCount(1)
 await page.click('.syllabus a[href="/learn/19-0"]')
 await expect(page.locator('#note')).toHaveValue('Imported')
 await page.fill('#note','Updated')
 await page.reload()
 await expect(page.locator('#note')).toHaveValue('Updated')
 await page.click('.syllabus a[href="/learn/19-1"]')
 await page.check('input[data-part]')
 const rubric=keys['CRS-WEB-101'].M02
 await page.fill('#knowledge input',rubric.check.answer.split('~')[0])
 await page.click('#knowledge button')
 await page.click('#afterCheck button')
 await page.fill('[name=lab]',rubric.lab.answer.split('~')[0])
 await page.click('form[data-study=lab] button')
 await page.click('#unlocked button')
 await solve(page,rubric)
 await page.click('form[data-study=quiz] button')
 await page.click('dialog a[href="/exam/19"]')
 await solve(page,keys['CRS-WEB-101'].final)
 await page.click('#final button')
 await page.click('#review a[href="/certificate/19"]')
 await expect(page.locator('.cert')).toContainText('Internet & Web Fundamentals')
 await expect(page.locator('.cert strong')).toHaveText('Rik')
 await page.goto('/certificates')
 await expect(page.locator('a[href="/certificate/0"]')).toBeVisible()
 await expect(page.locator('a[href="/certificate/19"]')).toBeVisible()
 await page.goto('/dashboard')
 await expect(page.locator('.stats').first()).toContainText('200')
 await page.goto('/notebook')
 await expect(page.locator('main')).toContainText('existing')
})
test('academy grading rejects cross-origin and malformed requests',async({request})=>{
 const data={course:c.id,section:c.modules[0].id,answers:{}}
 expect((await request.post('/api/academy',{headers:{Authorization:'Bearer verified-access',Origin:'https://example.invalid'},data})).status()).toBe(403)
 expect((await request.post('/api/academy',{headers:{Authorization:'Bearer verified-access',Origin:'http://127.0.0.1:3000'},data})).status()).toBe(400)
})
test('all roadmaps, imported award and new courses use the shared navigation',async({page,request})=>{
 const records=Object.fromEntries(web.modules.map((m,i)=>[m.id,answerSet(i?keys['CRS-WEB-101'].M02:keys['CRS-WEB-101'].M01)]))
 records.final=answerSet(keys['CRS-WEB-101'].final)
 await page.addInitScript(({id,records})=>{
  localStorage.setItem('dj:v21:mock:'+id,JSON.stringify({name:'Rik',earned:'2026-12-29',records}))
  localStorage.setItem('dj:v21:another-account:CRS-CS-101',JSON.stringify({notes:{'MOD-CS-101-M01':'private'}}))
 },{id:web.id,records})
 await page.goto('/academy/'+web.id+'/certificate')
 await expect(page.locator('.cert')).toContainText('Rik')
 await expect(page.locator('.cert')).toContainText('2026-12-29')
 await page.goto('/paths')
 await expect(page.locator('.card')).toHaveCount(30)
 const stats=await page.evaluate(()=>{
  const {tracks,careers}=window as any
  const ids=careers.flatMap((c:any)=>c[3])
  return {coversAll:tracks.every((t:any)=>ids.includes(t.id)),total:tracks.flatMap((t:any)=>t.lessons).length,
   links:new Set([...document.querySelectorAll('.card')].map(a=>a.getAttribute('href'))).size,
   cached:localStorage.getItem('dj:mock')!==null}
 })
 expect(stats).toEqual({coversAll:true,total:104,links:30,cached:false})
 const saved=await request.get('http://127.0.0.1:54329/rest/v1/journeys',{headers:{Authorization:'Bearer verified-access'}})
 const state=(await saved.json())[0].state
 expect(state.name).toBe('Rik')
 expect(JSON.stringify(state)).not.toContain('private')
})

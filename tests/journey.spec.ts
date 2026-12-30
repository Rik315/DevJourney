import {test,expect} from '@playwright/test'
test('home, first lab, quiz and no premature certificate',async({page})=>{
 await page.goto('/')
 await expect(page.locator('.pitch')).toBeVisible()
 await page.locator('.pitch .primary').click()
 await page.locator('[name=name]').fill('Learner')
 await page.locator('#profile button').click()
 await page.locator('a[href="/learn/0-0"]').first().click()
 await page.locator('[data-do="stage:2"]').click()
 await expect(page.locator('#notice')).toBeVisible()
 await page.fill('#knowledge input',page.url().includes('/6-0')?'4':'32000')
 await page.click('#knowledge button')
 await page.click('#afterCheck button')
 await page.locator('#answer').fill('function solve(n){return n*20}')
 await page.locator('[data-do=test]').click()
 await page.locator('#unlocked button').click({timeout:9000})
 await page.locator('input[value="0"]').check()
 await page.locator('[data-do=grade]').click()
 await expect(page.locator('dialog')).toContainText('Modul tuntas')
 await page.goto('/certificate/0')
 await expect(page.locator('h2')).toContainText('Mulai dari satu kursus')
 await expect(page.locator('.cert strong')).toHaveText('Nama Kamu')
 await expect(page.locator('#qr')).toHaveCount(0)
})
test('mobile home and navigation',async({page})=>{
 await page.setViewportSize({width:390,height:844})
 await page.goto('/')
 await expect(page.locator('.pitch')).toBeVisible()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
 await page.locator('[data-do=lang]').click()
 await expect(page.locator('.pitch h1')).toContainText('Level up.')
 await page.locator('[data-do=theme]').click()
 await expect(page.locator('html')).toHaveClass(/light/)
 await page.locator('.menu').click()
 await page.locator('#drawer a[href="/paths"]').click()
 await expect(page.locator('.card')).toHaveCount(30)
})

test('extracted index.html works without a server',async({page})=>{
 const {pathToFileURL}=await import('node:url')
 const {resolve}=await import('node:path')
 await page.goto(pathToFileURL(resolve('index.html')).href)
 await page.locator('[data-do="demo"]').click()
 await page.locator('[data-do="try:60"]').click()
 await expect(page.locator('#response')).toContainText('Tepat')
 await page.locator('[data-do="close"]').click()
 await page.locator('.bar a[href="#/playground"]').click()
 await page.locator('[data-do=run]').click()
 await expect(page.locator('#output')).toContainText('100 XP')
 await page.locator('[data-do="mode:html"]').click()
 await page.locator('[data-do=run]').click()
 await expect(page.frameLocator('#output iframe').locator('h1')).toHaveText('DevJourney')
})
test('scenario, saved note and language',async({page})=>{
 await page.goto('/learn/6-0')
 await page.fill('#note','Triage notes')
 await page.fill('#knowledge input',page.url().includes('/6-0')?'4':'32000')
 await page.click('#knowledge button')
 await page.click('#afterCheck button')
 await page.check('input[value="0"]')
 await page.locator('[data-do="test"]').click()
 await expect(page.locator('#unlocked button')).toBeVisible()
 await page.reload()
 await expect(page.locator('#note')).toHaveValue('Triage notes')
 await page.locator('[data-do="lang"]').click()
 await expect(page.locator('.prose h2')).toHaveText('Alert triage')
})
test('guest feedback is stored locally',async({page})=>{
 await page.goto('/feedback')
 await page.fill('[name=message]','Testing local feedback')
 await page.locator('#feedback .primary').click()
 await expect(page.locator('#notice')).toContainText('Tersimpan')
 expect(await page.evaluate(()=>localStorage.getItem('dj:feedback'))).toContain('Testing local feedback')
})
test('Python playground loads the pinned runtime',async({page})=>{
 test.setTimeout(75000)
 await page.goto('/playground')
 await page.locator('[data-do="mode:py"]').click()
 await page.locator('[data-do=run]').click()
 await expect(page.locator('#output')).toContainText('60 XP',{timeout:52000})
})

test('SOC route separates courses and permits public browsing',async({page})=>{
 await page.goto('/')
 await page.click('.careers a[href="/career/soc"]')
 const entries=page.locator('.route .step')
 await expect(entries).toHaveCount(14)
 await expect(entries.first()).toContainText('Networking Fundamentals')
 await page.click('a[href="/path/9"]')
 await expect(page.locator('.title')).toContainText('SIEM Fundamentals')
 await page.goto('/path/5')
 await expect(page.locator('.syllabus a')).toHaveCount(8)
})
test('award after passing both modules and final only, persistent on reload',async({page})=>{
 for(let n=0;n<2;n++){
  await page.goto('/learn/11-'+n)
  await page.fill('#knowledge input',n?'91':'0')
  await page.click('#knowledge button')
  await page.click('#afterCheck button')
  await page.check('input[name="lab"][value="0"]')
  await page.click('[data-do=test]')
  await page.click('#unlocked button')
  await page.check('input[name="quiz"][value="0"]')
  await page.click('[data-do=grade]')
  await expect(page.locator('dialog')).toBeVisible()
 }
 await page.goto('/exam/11')
 await page.fill('input[name="11-0"]','200')
 await page.fill('input[name="11-1"]','Wrong')
 await page.fill('input[name=name]','Learner')
 await page.click('#final button')
 await expect(page.locator('#review')).toContainText('50%')
 await expect(page.locator('a[href="/certificate/11"]')).toHaveCount(0)
 await page.fill('input[name="11-1"]','Location')
 await page.click('#final button')
 await page.click('a[href="/certificate/11"]')
 await page.reload()
 await expect(page.locator('.cert strong')).toHaveText('Learner')
 await expect(page.locator('.cert')).toContainText('HTTP & API Design')
 await expect(page.locator('#qr')).toHaveCount(0)
})
test('public registry fails closed without credentials',async({request})=>{
 expect((await request.get('/api/awards?id=bad-id')).status()).toBe(404)
 expect((await request.get('/api/awards?id=DJ-00000000-0000-4000-8000-000000000000')).status()).toBe(503)
 expect((await request.post('/api/awards',{data:{}})).status()).toBe(403)
})

test('mobile profile, year of activity and pinned projects',async({page})=>{
 await page.setViewportSize({width:375,height:812})
 await page.goto('/profile')
 await expect(page.locator('.calendar i')).toHaveCount(365)
 await page.fill('[name=repo]','Rik315/DevJourney')
 await page.click('#repo button')
 await page.reload()
 const pin=page.locator('a[href="https://github.com/Rik315/DevJourney"]')
 await expect(pin).toBeVisible()
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
 await page.click('[data-do="unpin:0"]')
 await expect(pin).toHaveCount(0)
})
import jsQR from 'jsqr'
test('issued QR decodes to canonical URL, verification reflects registry status (fixture)',async({page})=>{
 const key='DJ-12345678-1234-4567-8123-123456789ABC'
 const verifyUrl='https://devjourney.example/verify/'+key
 const record={course:5,who:'Learner',title:'Cybersecurity Fundamentals',key,verifyUrl,modules:8,date:'2026-12-30',revoked:false}
 // Supply an in-memory auth adapter. The actual Next QR encoder and UI still run.
 await page.route('**/app.js',async route=>{
  const src=await route.fetch()
  await route.fulfill({response:src,body:await src.text()+`
  const startWithFixture=window.mountJourney
  const db={select(){return db},eq(){return db},maybeSingle(){return {data:null}}}
  window.mountJourney=(root,_,qr)=>startWithFixture(root,{
    auth:{getSession:async()=>({data:{session:{user:{id:'mock'},access_token:'fixture'}}})},from:()=>db
  },qr)`})
 })
 let status=200
 await page.route('**/api/awards*',route=>route.fulfill({status,json:route.request().url().includes('?')?record:[record]}))
 await page.goto('/certificate/5')
 await expect(page.locator('#qr')).toBeVisible()
 const pixels=await page.locator('#qr').evaluate((img:HTMLImageElement)=>{
   const canvas=document.createElement('canvas')
   canvas.width=canvas.height=256
   const ctx=canvas.getContext('2d')!
   ctx.drawImage(img,0,0)
   return Array.from(ctx.getImageData(0,0,256,256).data)
 })
 expect(jsQR(new Uint8ClampedArray(pixels),256,256)?.data).toBe(verifyUrl)
 await page.click('a[href="/verify/'+key+'"]')
 await expect(page.locator('#validity')).toContainText('Terverifikasi')
 await expect(page.locator('#validity')).toContainText(record.title)
 await expect(page.locator('#validity')).toContainText('8/8')
 status=410
 await page.reload()
 await expect(page.locator('#validity')).toContainText('dicabut')
})


test('SIEM time boundary, SQL null filtering and project self-review',async({page})=>{
 await page.goto('/learn/9-1')
 await expect(page.locator('#trace')).toContainText('Jumlah event = 2')
 await page.selectOption('#experiment','1')
 await expect(page.locator('#trace')).toContainText('12:05 · A')
 await expect(page.locator('#trace')).toContainText('Jumlah event = 1')
 await page.fill('#knowledge input','3')
 await page.click('#knowledge button')
 await expect(page.locator('#explain')).toContainText('batas kanan')
 await page.goto('/learn/10-1')
 await page.selectOption('#experiment','2')
 await expect(page.locator('#trace')).toHaveText('id 8 · score NULL')
 await page.goto('/projects/9')
 await page.fill('[data-project="9"]','A / 02:01 UTC')
 await page.locator('details[open] details summary').click()
 await expect(page.locator('details[open] details p')).toContainText('02.05')
 await page.reload()
 await expect(page.locator('[data-project="9"]')).toHaveValue('A / 02:01 UTC')
})
test('complete bilingual catalog renders on narrow screen',async({page})=>{
 await page.setViewportSize({width:360,height:800})
 await page.goto('/paths')
 await expect(page.locator('.card')).toHaveCount(30)
 const failures=await page.evaluate(()=>{
  const errors:string[]=[]
  for(let n=0;n<2;n++){
   for(const course of (window as any).tracks)for(const lesson of course.lessons){
    history.replaceState({},'', '/learn/'+lesson.id)
    window.dispatchEvent(new PopStateEvent('popstate'))
    if(!document.querySelector('#knowledge input')||document.documentElement.scrollWidth>360||document.querySelector('.prose')?.textContent?.includes('undefined|'))errors.push(lesson.id)
   }
   document.querySelector<HTMLButtonElement>('[data-do=lang]')!.click()
  }
  return errors
 })
 expect(failures).toEqual([])
})


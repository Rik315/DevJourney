import {test,expect} from '@playwright/test'
import keys from '../curriculum/answers.json'
import c from '../curriculum/courses/CRS-CS-101.json'
const course='/academy/'+c.id
test('learning center: roadmap, bilingual, lesson gate, assessment and saved progress',async({page})=>{
 await page.goto('/academy')
 await expect(page.locator('.card')).toHaveCount(15)
 await page.getByRole('button',{name:'SOC Analyst',exact:true}).click()
 await expect(page.locator('.card')).toHaveCount(7)
 await page.getByRole('button',{name:'SOC Analyst',exact:true}).click()
 await page.locator('a[href="'+course+'"]').click()
 await expect(page.getByRole('heading',{name:c.name})).toBeVisible()
 await page.locator('a[href="'+course+'/final"]').click()
 await expect(page.getByText('Selesaikan semua modul terlebih dahulu.')).toBeVisible()
 await page.goto(course+'/'+c.modules[0].id)
 await expect(page.getByText('Tandai semua lesson telah dibaca untuk membuka evaluasi.')).toBeVisible()
 for(const checkbox of await page.locator('.academy-lesson input').all())await checkbox.check()
 const section=keys['CRS-CS-101'].M01
 const questions=[c.modules[0].check,c.modules[0].exercise,...c.modules[0].quiz]
 for(const [i,q] of questions.entries()){
  const field=page.locator('.academy-questions fieldset').nth(i)
  const answer=(section as Record<string,{answer:string}>)[q.id].answer.split('~')[0]
  if(q.options.length)await field.locator('input[value="'+answer+'"]').check()
  else await field.locator('input').fill(answer)
 }
 await page.getByRole('button',{name:'Periksa jawaban'}).click()
 await expect(page.getByRole('heading',{name:'100% · Lulus'})).toBeVisible()
 await page.reload()
 await expect(page.getByText('1/4 modul lulus')).toBeVisible()
 await page.getByRole('button',{name:'ID',exact:true}).click()
 await expect(page.getByText('English navigation and module notes', {exact:false})).toBeVisible()
 await page.goto(course+'/certificate')
 await expect(page.getByText('Pass all modules and the final before earning the certificate.')).toBeVisible()
})
test('academy grading rejects cross-origin and malformed requests',async({request})=>{
 const data={course:c.id,section:c.modules[0].id,answers:{}}
 expect((await request.post('/api/academy',{headers:{Origin:'https://example.invalid'},data})).status()).toBe(403)
 expect((await request.post('/api/academy',{headers:{Origin:'http://127.0.0.1:3000'},data})).status()).toBe(400)
})

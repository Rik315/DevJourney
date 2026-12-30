import {test as base} from '@playwright/test'
export const test=base.extend({
 page:async({page,request},use)=>{
  await request.post('http://127.0.0.1:54329/reset')
  const session={access_token:'verified-access',refresh_token:'refresh',expires_at:Math.floor(Date.now()/1000)+3600,user:{id:'mock',app_metadata:{}}}
  await page.context().addCookies([{name:'sb-127-auth-token',value:'base64-'+Buffer.from(JSON.stringify(session)).toString('base64url'),url:'http://127.0.0.1:3000'}])
  await use(page)
 }
})

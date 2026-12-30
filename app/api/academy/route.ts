import {account} from '../../../lib/account'
import {grade} from '../../../lib/academy-grade.mjs'
export const dynamic='force-dynamic'
export async function POST(req:Request){
 const respond=(status:number,body:unknown)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}})
 try{
  if(!await account(req))return respond(401,{error:'auth'})
  const origin=req.headers.get('origin')
  const host=req.headers.get('host')
  const sameOrigin=origin===new URL(req.url).origin||origin===process.env.DEVJOURNEY_ORIGIN||Boolean(origin&&host&&new URL(origin).host===host&&['http:','https:'].includes(new URL(origin).protocol))
  if(!sameOrigin||req.headers.get('sec-fetch-site')==='cross-site')return respond(403,{error:'origin'})
  if(!req.headers.get('content-type')?.startsWith('application/json'))return respond(415,{error:'type'})
  const length=Number(req.headers.get('content-length'))
  if(!length||length>24000)return respond(413,{error:'size'})
  const data=await req.json()
  if(typeof data.course!=='string'||typeof data.section!=='string')return respond(400,{error:'input'})
  const result=grade(data.course,data.section,data.answers,data.phase)
  return result?respond(200,result):respond(400,{error:'input'})
 }catch{return respond(400,{error:'input'})}
}

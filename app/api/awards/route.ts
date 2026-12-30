import {member} from '../../../lib/account'
import {createClient} from '@supabase/supabase-js'
import {assess} from '../../../lib/grading.mjs'
import courses from '../../../lib/rubric.json'
import {courses as academyCourses,assessAcademy} from '../../../lib/academy-grade.mjs'

export const dynamic='force-dynamic'
const fields='key,course,title,who,date,modules,revoked'
function reply(status:number, result:unknown=null){
 return Response.json(result,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}})
}
function siteOrigin(){
 const value=process.env.DEVJOURNEY_ORIGIN
 if(!value)return null
 try{
  const url=new URL(value)
  return url.protocol==='https:'&&url.origin===value&&!/^(localhost|127\.|\[::1\])/.test(url.hostname)?value:null
 }catch{return null}
}
function dbClient(){
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY
 if(!url||!key)return null
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})
}
async function owner(req:Request,db:NonNullable<ReturnType<typeof dbClient>>){
 const token=req.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1]
 if(!token)return null
 const {data,error}=await db.auth.getUser(token)
 return error?null:member(data.user)?.id
}

export async function GET(req:Request){
 try{
  const id=new URL(req.url).searchParams.get('id')
  if(id!==null&&!/^DJ-[A-F0-9]{8}(?:-[A-F0-9]{4}){3}-[A-F0-9]{12}$/.test(id))return reply(404)
  const db=dbClient()
  if(!db)return reply(503)
  if(id!==null){
   const {data,error}=await db.from('credentials').select(fields).eq('key',id).maybeSingle()
   if(error)return reply(503)
   if(!data)return reply(404)
   if(data.revoked)return reply(410)
   return reply(200,data)
  }
  const uid=await owner(req,db)
  if(!uid)return reply(401)
  const {data,error}=await db.from('credentials').select(fields).eq('owner_id',uid)
  const origin=siteOrigin()
  return error?reply(503):reply(200,data.map(c=>({...c,verifyUrl:origin?origin+'/verify/'+c.key:null})))
 }catch{return reply(503)}
}

export async function POST(req:Request){
 try{
  const origin=siteOrigin()
  if(!origin||origin!==req.headers.get('origin'))return reply(403)
  if(!req.headers.get('content-type')?.startsWith('application/json'))return reply(415)
  const size=Number(req.headers.get('content-length'))
  if(!size||size>24000)return reply(413)
  const db=dbClient()
  if(!db)return reply(503)
  const uid=await owner(req,db)
  if(!uid)return reply(401)
  const v=await req.json().catch(()=>null)
  if(!Number.isInteger(v?.course)||v.consent!==true||typeof v.name!=='string'||!v.name.trim()||v.name.length>42)return reply(400)
  const modern=academyCourses.find(c=>c.number===v.course)
  const t=modern||courses[v.course]
  if(!t)return reply(400)
  const report=modern?assessAcademy(modern.id,v.records):assess(t,v.records)
  if(!report)return reply(422)
  const {error}=await db.from('credentials').insert({owner_id:uid,course:v.course,who:v.name.trim(),title:t.name,...report})
  if(error&&error.code!=='23505')return reply(503)
  return reply(error?200:201,{ok:true})
 }catch{return reply(503)}
}


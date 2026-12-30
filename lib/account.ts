import { createClient, type User } from '@supabase/supabase-js'

export function config(){
 return {url:process.env.NEXT_PUBLIC_SUPABASE_URL||'',key:process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||''}
}
export function member(user:User|null){
 return user && !user.is_anonymous && (user.email_confirmed_at||user.phone_confirmed_at) ? user : null
}
export async function account(req:Request){
 const token=req.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1]
 const {url,key}=config()
 if(!url||!key||!token)return null
 try{
  const db=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}})
  const {data,error}=await db.auth.getUser(token)
  return error?null:member(data.user)
 }catch{return null}
}

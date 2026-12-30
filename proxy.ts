import {createServerClient} from '@supabase/ssr'
import {NextRequest,NextResponse} from 'next/server'
import {config as settings,member} from './lib/account'

export async function proxy(req:NextRequest){
 const {pathname}=req.nextUrl
 if(/^\/(?:$|(?:login|register|about|paths|journey|careers|feedback)\/?$|(?:path|career|verify|member|academy)(?:\/|$))/.test(pathname)) return NextResponse.next()
 const {url,key}=settings()
 const login=req.nextUrl.clone()
 login.pathname='/login'
 login.search=''
 login.searchParams.set('next',pathname)
 const denied=NextResponse.redirect(login)
 const allowed=NextResponse.next()
 for(const response of [denied,allowed])response.headers.set('Cache-Control','private, no-store')
 if(!url||!key)return denied
 try{
  const client=createServerClient(url,key,{cookies:{
   getAll:()=>req.cookies.getAll(),
   setAll:cookies=>{for(const c of cookies)for(const r of [allowed,denied])r.cookies.set(c.name,c.value,c.options)}
  }})
  const {data,error}=await client.auth.getUser()
  const user=member(data.user)
  if(error||!user)return denied
  if(pathname.split('/')[1]==='admin'&&user.app_metadata.role!=='admin')return new NextResponse(null,{status:403})
  return allowed
 }catch{return denied}
}
export const config={matcher:['/((?!api/|_next/|runtime/(?!study[.]js)|app\\.js$|art\\.js$|engine\\.js$|journey\\.css$|manifest\\.webmanifest$|mark\\.svg$|favicon\\.ico$).*)']}

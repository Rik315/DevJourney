import {member} from '../../../lib/account'
import {createClient} from '@supabase/supabase-js'

const fail = (status:number) => Response.json({text:null},{status})

export async function POST(request:Request) {
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishable=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  const key=process.env.GEMINI_API_KEY
  const model=process.env.GEMINI_MODEL
  if (!url || !publishable || !key || !model) return fail(503)
  if (Number(request.headers.get('content-length'))>6000) return fail(413)
  const token=request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1]
  if(!token) return fail(401)
  try {
    const db=createClient(url,publishable,{
      global:{headers:{Authorization:'Bearer '+token}},
      auth:{persistSession:false,autoRefreshToken:false}
    })
    const {data:{user}}=await db.auth.getUser(token)
    if(!member(user)) return fail(401)
    const input=await request.json().catch(()=>null)
    if(typeof input?.question!=='string'||typeof input?.topic!=='string'||
      !input.question.trim()||input.question.length>800||input.topic.length>120)return fail(400)
    const {data:allowed,error}=await db.rpc('take_tutor_credit')
    if(error||!allowed)return fail(429)
    const upstream=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent',{
      method:'POST',signal:AbortSignal.timeout(18000),
      headers:{'Content-Type':'application/json','x-goog-api-key':key},
      body:JSON.stringify({
        systemInstruction:{parts:[{text:'You are Journey AI, a beginner programming tutor. Give one short hint, a small example and a follow-up question. Never supply lab solutions or ask for personal data. For security topics cover defensive practices, ethical reporting and safe design only. Decline offensive operations. Reply in '+(input.lang==='en'?'English':'Indonesian')+'.'}]},
        contents:[{role:'user',parts:[{text:input.topic+'\n'+input.question}]}],
        generationConfig:{maxOutputTokens:650}
      })
    })
    if(!upstream.ok)return fail(502)
    const data=await upstream.json()
    const text=data.candidates?.[0]?.content?.parts?.find((part:{text?:string})=>part.text)?.text
    return text ? Response.json({text},{headers:{'Cache-Control':'no-store'}}) : fail(502)
  }catch{return fail(502)}
}


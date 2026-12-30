// Loopback-only Supabase test double, separate from the Next.js process.
import http from 'node:http'
const user={id:'mock',email:'student@example.test',email_confirmed_at:'2026-01-01',app_metadata:{},user_metadata:{},role:'authenticated',is_anonymous:false}
let state=null
http.createServer(async(req,res)=>{
 res.setHeader('Access-Control-Allow-Origin','http://127.0.0.1:3000')
 res.setHeader('Access-Control-Allow-Methods','POST,GET,OPTIONS')
 res.setHeader('Access-Control-Allow-Headers',req.headers['access-control-request-headers']||'*')
 res.setHeader('Content-Type','application/json')
 const send=(v,status=200)=>{res.statusCode=status;res.end(JSON.stringify(v))}
 const url=new URL(req.url,'http://localhost')
 if(req.method==='OPTIONS'||url.pathname==='/')return send({})
 let body=''
 for await(const chunk of req)body+=chunk
 if(url.pathname==='/reset'){state=body?JSON.parse(body):null;return send({})}
 if(url.pathname==='/auth/v1/token')return send({access_token:'verified-access',refresh_token:'refresh',token_type:'bearer',expires_in:3600,user})
 if(url.pathname==='/auth/v1/user'&&req.headers.authorization==='Bearer anonymous')return send({...user,is_anonymous:true})
 if(url.pathname==='/auth/v1/user'&&req.headers.authorization==='Bearer pending')return send({...user,email_confirmed_at:null})
 if(req.headers.authorization!=='Bearer verified-access')return send({message:'Invalid session'},401)
 if(url.pathname==='/auth/v1/user')return send(user)
 if(url.pathname==='/auth/v1/logout')return send({})
 if(url.pathname==='/rest/v1/journeys'){
  if(req.method==='POST'){
   const row=JSON.parse(body)
   if(row.id!=='mock')return send({},403)
   state=row.state
   return send({},201)
  }
  return send(state?[{state}]:[])
 }
 if(url.pathname==='/rest/v1/feedback')return send({},201)
 send({},404)
}).listen(54329,'127.0.0.1')

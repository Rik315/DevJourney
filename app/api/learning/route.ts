import {account} from '../../../lib/account'
import tracks from '../../../lib/learning.json'
export const dynamic='force-dynamic'
export async function GET(req:Request){
 const user=await account(req)
 const headers={'Cache-Control':'private, no-store',Vary:'Authorization'}
 return user?Response.json({id:user.id,admin:user.app_metadata?.role==='admin',tracks},{headers}):Response.json({error:'sign-in required'},{status:401,headers})
}

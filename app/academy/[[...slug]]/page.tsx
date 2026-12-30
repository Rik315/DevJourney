import Academy from '../academy-client'
export default async function Page({params}:{params:Promise<{slug?:string[]}>}){
 const {slug=[]}=await params
 return <Academy slug={slug}/>
}

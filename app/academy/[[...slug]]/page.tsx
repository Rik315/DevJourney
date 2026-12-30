import { redirect, notFound } from 'next/navigation'
import catalog from '../../../curriculum/catalog.mjs'

// Existing bookmarks keep pointing to the corresponding lesson or credential.
export default async function Page({params}:{params:Promise<{slug?:string[]}>}){
  const {slug=[]}=await params
  if (!slug.length) redirect('/paths')
  const course=catalog.find(item=>item.id===slug[0])
  if (!course || slug.length>2) notFound()
  const section=slug[1]
  if (!section) redirect('/path/'+course.number)
  if (section==='final') redirect('/exam/'+course.number)
  if (section==='certificate') redirect('/certificate/'+course.number)
  const index=course.modules.findIndex(item=>item.id===section)
  if(index<0) notFound()
  redirect('/learn/'+course.number+'-'+index)
}

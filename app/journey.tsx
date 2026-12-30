'use client'
import { useEffect, useRef } from 'react'
import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const client = typeof window !== 'undefined' && url && key ? createClient(url,key) : null
let boot: Promise<void> | undefined

async function scripts() {
  for (const name of ['courses','academy','workshops','runtime/study','study','engine','art','app']) {
    await new Promise<void>((resolve,reject)=>{
      const script=document.createElement('script')
      script.src='/'+name+'.js'
      script.onload=()=>resolve()
      script.onerror=()=>reject(new Error(name))
      document.head.appendChild(script)
    })
  }
}
export default function Journey(){
  const root=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    let cancelled=false
    let stop:(()=>void)|undefined
    boot ??= scripts()
    boot.then(()=>{
      if(cancelled) return
      stop = (window as any).mountJourney(root.current,client,async (text:string)=>{
        const qr = await import('qrcode')
        return qr.toDataURL(text,{margin:4,width:256})
      })
    }).catch(()=>{if(root.current) root.current.textContent='Gagal memuat aplikasi. Muat ulang halaman.'})
    return ()=>{cancelled=true; stop?.()}
  },[])
  return <div id="app" ref={root} />
}


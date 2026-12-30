// Bundle the pinned, minimal Pyodide distribution for Next.js.
import {mkdir,copyFile} from 'node:fs/promises'
const dest = new URL('../public/runtime/',import.meta.url)
await mkdir(dest,{recursive:true})
for(const name of ['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','pyodide-lock.json','python_stdlib.zip']){
  await copyFile(new URL('../node_modules/pyodide/'+name,import.meta.url),new URL(name,dest))
}


import {readFile,writeFile} from 'node:fs/promises'
import vm from 'node:vm'
// Build server rubric only from the versioned, repository-owned course definitions.
const context = vm.createContext({window:{}})
for (const name of ['courses','academy','workshops']) {
 vm.runInContext(await readFile(new URL('../curriculum/legacy/'+name+'.js',import.meta.url),'utf8'),context)
}
const rubric=context.window.tracks.map(({name,lessons})=>({name,lessons:lessons.map(({id,work,tests,answers,options})=>({id,
 work:{check:{key:work.check.key},exam:{key:work.exam.key}},tests,answers:[answers[0]],options:tests?[]:[options[0]]
}))}))
await writeFile(new URL('../lib/rubric.json',import.meta.url),JSON.stringify(rubric))


const {catalog}=await import('./study.mjs')
context.window.studyCourses=catalog
vm.runInContext(await readFile(new URL('../curriculum/legacy/study.js',import.meta.url),'utf8'),context)
const {tracks,careers}=context.window
const guides=JSON.parse(await readFile(new URL('../curriculum/guides.json',import.meta.url),'utf8'))
const {markdown}=await import('./study.mjs')
for(const t of tracks)for(const l of t.lessons){
 const guide=guides[l.id]
 if(!guide)throw Error('Missing beginner lesson '+l.id)
 l.guide={...guide,concept:markdown(guide.concept),example:markdown(guide.example)}
}
// Avoid sending a second copy of the module in the course metadata.
for(const t of tracks)if(t.course)delete t.course.modules
const outline=tracks.map(({id,name,display,icon,color,desc,project,course,lessons})=>({
 id,name,display,icon,color,desc,project,
 course:course?{id:course.id,intro:course.intro,introEn:course.introEn,prerequisites:course.prerequisites}:undefined,
 lessons:lessons.map(({id,index,track,title})=>({id,index,track,title}))
}))
await writeFile(new URL('catalog.js',dest),'window.tracks='+JSON.stringify(outline)+';window.careers='+JSON.stringify(careers))
await writeFile(new URL('../lib/learning.json',import.meta.url),JSON.stringify(tracks))
// Remove the public data file left behind by earlier builds.
const {rm}=await import('node:fs/promises')
await rm(new URL('study.js',dest),{force:true})
const {matches}=await import('../lib/match.mjs')
await writeFile(new URL('answers.js',dest),'window.matches='+matches.toString())

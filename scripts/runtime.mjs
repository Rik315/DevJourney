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
 vm.runInContext(await readFile(new URL('../public/'+name+'.js',import.meta.url),'utf8'),context)
}
const rubric=context.window.tracks.map(({name,lessons})=>({name,lessons:lessons.map(({work,tests,answers,options})=>({
 work:{check:{key:work.check.key},exam:{key:work.exam.key}},tests,answers:[answers[0]],options:tests?[]:[options[0]]
}))}))
await writeFile(new URL('../lib/rubric.json',import.meta.url),JSON.stringify(rubric))


await import('./study.mjs')

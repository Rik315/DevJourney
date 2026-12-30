// Bundle the pinned, minimal Pyodide distribution for Next.js.
import {mkdir,copyFile} from 'node:fs/promises'
const dest = new URL('../public/runtime/',import.meta.url)
await mkdir(dest,{recursive:true})
for(const name of ['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','pyodide-lock.json','python_stdlib.zip']){
  await copyFile(new URL('../node_modules/pyodide/'+name,import.meta.url),new URL(name,dest))
}

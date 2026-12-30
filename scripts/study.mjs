// Compile only repository-owned teaching text. Do not expose grading rubrics.
import {writeFile} from 'node:fs/promises'
import {createElement as h} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import Markdown from 'react-markdown'
import gfm from 'remark-gfm'
import courses from '../curriculum/catalog.mjs'

const components={
  a:({href,children})=>href?.startsWith('https://')?h('a',{href,target:'_blank',rel:'noreferrer',className:'accent'},children):h('span',null,children),
  img:()=>null,
  table:({children})=>h('div',{className:'lesson-table'},h('table',null,children)),
  h1:({children})=>h('h3',null,children),
  h2:({children})=>h('h3',null,children)
}
const markdown=text=>text?renderToStaticMarkup(h(Markdown,{skipHtml:true,remarkPlugins:[gfm],components},text)):''
const question=q=>({...q,prompt:markdown(q.prompt),en:markdown(q.en),options:q.options.map(markdown)})
const catalog=courses.map(c=>({...c,final:c.final.map(question),modules:c.modules.map(m=>({
  ...m,lessons:m.lessons.map(l=>({...l,body:markdown(l.body)})),
  worked:(m.worked||[]).map(w=>({...w,body:markdown(w.body),bodyEn:markdown(w.bodyEn)})),
  lab:markdown(m.lab),quiz:m.quiz.map(question)
}))}))
await writeFile(new URL('../public/runtime/study.js',import.meta.url),'window.studyCourses='+JSON.stringify(catalog)+';\n')

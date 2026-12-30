import {parse} from 'acorn'

// Evaluate a small numeric language. No JavaScript execution, property traversal,
// imports, dynamic calls or arbitrary loops are available in the server grader.
function evaluate(code,input){
 if(typeof code!=='string'||code.length>1600)throw Error('size')
 const ast=parse(code,{ecmaVersion:2022})
 const f=ast.body[0]
 if(ast.body.length!==1||f.type!=='FunctionDeclaration'||f.id.name!=='solve'||f.params.length!==1||f.params[0].type!=='Identifier'||f.async||f.generator)throw Error('shape')
 const env=new Map([[f.params[0].name,input]])
 let budget=300
 const expr=n=>{
  if(--budget<0)throw Error('budget')
  if(n.type==='Identifier'&&env.has(n.name))return env.get(n.name)
  if(n.type==='Literal'&&['number','boolean'].includes(typeof n.value))return n.value
  if(n.type==='BinaryExpression'){
   const x=expr(n.left),y=expr(n.right)
   if(typeof x!=='number'||typeof y!=='number')throw Error('number')
   switch(n.operator){
    case '*':return x*y
    case '+':return x+y
    case '-':return x-y
    case '>=':return x>=y
    case '>':return x>y
    case '<':return x<y
    case '<=':return x<=y
    case '===':return x===y
   }
  }
  if(n.type==='ConditionalExpression')return expr(n.test)?expr(n.consequent):expr(n.alternate)
  if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&!n.callee.computed&&n.callee.object.name==='Math'&&n.callee.property.name==='max'&&n.arguments.length===2)return Math.max(...n.arguments.map(expr))
  throw Error('expression')
 }
 for(const s of f.body.body){
  if(s.type==='ReturnStatement')return expr(s.argument)
  if(s.type==='VariableDeclaration'&&s.declarations.length===1){
   const d=s.declarations[0]
   if(d.id.type!=='Identifier'||env.has(d.id.name))throw Error('declaration')
   env.set(d.id.name,expr(d.init));continue
  }
  if(s.type!=='ForOfStatement'||s.left.type!=='VariableDeclaration')throw Error('loop')
  const name=s.left.declarations[0].id.name,list=expr(s.right)
  const body=s.body.type==='BlockStatement'?s.body.body:[s.body]
  const op=body[0]?.expression
  if(!Array.isArray(list)||list.length>20||!name||env.has(name)||body.length!==1||op?.type!=='AssignmentExpression'||op.left.type!=='Identifier'||!env.has(op.left.name)||!['+=','='].includes(op.operator))throw Error('assignment')
  for(const v of list){
   env.set(name,v)
   const val=expr(op.right)
   if(typeof val!=='number')throw Error('number')
   env.set(op.left.name,op.operator==='+='?env.get(op.left.name)+val:val)
  }
  env.delete(name)
 }
 throw Error('return')
}

const same=(s,k)=>typeof s==='string'&&s.trim().toLowerCase()===k.toLowerCase()
export function assess(course,records){
 if(!course?.lessons||!Array.isArray(records)||records.length!==course.lessons.length)return null
 let correct=0
 try{
  for(const [i,l] of course.lessons.entries()){
   const a=records[i]
   if(!same(a.check,l.work.check.key)||a.quiz!==l.answers[0])return null
   if(l.tests){
    if(!l.tests.every(([input,result])=>evaluate(a.lab,input)===result))return null
   }else if(a.lab!==l.options[0])return null
   if(same(a.exam,l.work.exam.key))correct++
  }
 }catch{return null}
 const score=Math.floor(correct*100/records.length)
 return score>=80?{score,modules:records.length}:null
}


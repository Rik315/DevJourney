// Deterministic vector landscape, generated entirely on device.
window.art = (() => {
const paths={
terminal:'M4 5l7 7-7 7m9 0h7',globe:'M2 12h20M12 2a10 10 0 1 0 .01 0M12 2c-6 4-6 16 0 20 6-4 6-16 0-20',
phone:'M9 2h6q3 0 3 3v14q0 3-3 3H9q-3 0-3-3V5q0-3 3-3M11 18h2',monitor:'M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2M12 17v4m-5 0h10',
shield:'M12 2L3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',pulse:'M1 12h6l3-9 4 18 3-9h6',
lock:'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3',
branch:'M6 3v12m12-6q0 6-6 6t-6 1M6 16a3 3 0 1 0 .01 0M18 3a3 3 0 1 0 .01 0',
code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',up:'M5 19L19 5M6 5h13v13',check:'M4 12l5 5L20 6',
sun:'M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
moon:'M21 14A9 9 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5L5 19',play:'M6 4v16l14-8z',
spark:'M10 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9ZM20 2v6m-3-3h6',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
cup:'M6 3h12v5q0 8-6 8T6 8zM6 5H2q0 8 5 7m11-7h4q0 8-5 7m-5 4v5m-5 0h10',
lab:'M8 3h8m-6 0v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10',
flame:'M12 2q8 7 8 12a8 8 0 1 1-16 0q0-4 4-8l1 6q4-3 3-10Z',
bolt:'M14 2L3 14h8l-1 8 11-13h-8Z',gem:'M2 9l5-6h10l5 6-10 12zM2 9h20M9 3L7 9l5 12 5-12-2-6',
map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15',
star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
down:'M12 3v13m-5-5 5 5 5-5M3 16v5h18v-5',user:'M12 3a4 4 0 1 0 .01 0M4 21a8 7 0 1 1 16 0',
badge:'M12 2a7 7 0 1 0 .01 0M7 14l-1 8 6-3 6 3-1-8M9 9l2 2 4-4',
sound:'M2 9h5l5-5v16l-5-5H2zM16 8q4 4 0 8m3-11q7 7 0 14',
pause:'M8 5v14m8-14v14',pen:'M4 15L16 3l5 5L9 20l-6 1ZM13 6l5 5'}
function icon(n,s=20){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
function scene(){
 let seed=52
 const r=()=> (seed=seed*16807%2147483647)/2147483647
 const coord=n=>Math.round(n)
 let out='<svg aria-hidden="true" viewBox="0 0 920 670" width="100%" height="100%"><defs>'
 const grad=(name,colors,attr='x2="0" y2="1"')=>'<linearGradient id="'+name+'" '+attr+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 out+=grad('sky',['#090b18','#242367','#6746b4','#ffa6ad','#503c92','#080b1b'])+grad('moon',['#ffebee','#e7c5ff','#ac82ff','#665ae0'],'x1=".2" y1="0" x2=".7" y2="1"')+grad('land',['#a18fff','#433689','#191945','#0b0d23'])+grad('path',['#fff5be','#ffb0b9','#bb71ff','#618eff'])+grad('tail',['#ffffff00','#ffffff'])
 out+='<radialGradient id="shine"><stop stop-color="#ffe7fa"/><stop offset=".21" stop-color="#ffadff" stop-opacity=".65"/><stop offset="1" stop-color="#9d72ff" stop-opacity="0"/></radialGradient><filter id="blur"><feGaussianBlur stdDeviation="7"/></filter><path id="pine" d="M0 -98L-10 -59 -5 -62 -17 -41 -9 -45 -21 -23 -13 -26 -25 -6 -3 -10 -3 0 3 0 3 -10 25 -6 13 -26 21 -23 9 -45 17 -41 5 -62 10 -59Z"/><clipPath id="orb"><circle r="67"/></clipPath></defs>'
 out+='<rect width="920" height="670" fill="url(#sky)"/><circle cx="641" cy="235" r="323" fill="url(#shine)" opacity=".83"/>'
 for(let i=0;i<295;i++){
   let x=coord(r()*920), y=coord(r()*340)
   out+='<circle cx="'+x+'" cy="'+y+'" r="'+(i%12?'.8':'1.5')+'" fill="white" opacity="'+(.2+r()*.8).toFixed(1)+'"/>'
   if(i%30===0)out+='<path class="twinkle" fill="#fff" d="M'+x+' '+y+'l1-8 1 8 6 1-6 1-1 8-1-8-6-1z"/>'
 }
 out+='<g transform="translate(392 145) rotate(-21)"><circle r="134" fill="url(#shine)" opacity=".5"/><ellipse rx="117" ry="18" fill="none" stroke="#ddbaff" stroke-width="5" opacity=".55"/><circle r="67" fill="url(#moon)"/><g clip-path="url(#orb)" fill="none" stroke="#ffe7fd" opacity=".22">'
 for(let j=0;j<15;j++)out+='<path stroke-width="'+(j%4+1)+'" d="M-75 '+(j*9-65)+'q80 13 150 -2"/>'
 out+='</g><path d="M-116 0a116 18 0 0 0 232 0" fill="none" stroke="#f9ddff" stroke-width="5"/><path d="M-128 0a128 22 0 0 0 256 0" fill="none" stroke="#ffeefb"/></g><path class="meteor" d="M689 103l120 -60" stroke="url(#tail)" stroke-width="2"/>'
 function ridge(points,fill,rough,trees=0,lit=false){
   const samples=[]
   function split(x,y,X,Y,depth){
     if(depth<=0){samples.push([coord(x),coord(y)]);return}
     let a=(x+X)/2,b=(y+Y)/2+(r()-.5)*rough*depth
     split(x,y,a,b,depth-1);split(a,b,X,Y,depth-1)
   }
   points.slice(1).forEach(([X,Y],i)=>split(...points[i],X,Y,5))
   samples.push(points.at(-1))
   out+='<path d="M'+samples.join(' L')+' V700H0Z" fill="'+fill+'"/>'
   samples.forEach(([x,y],i)=>{
     if(lit && i%3===0){
       let [a,b]=samples[Math.min(i+5,samples.length-1)]
       out+='<path d="M'+x+' '+y+' L'+a+' '+b+' l'+coord(r()*120-95)+' '+coord(20+r()*105)+'Z" fill="'+(y>b?'#ffd1eb':'#312866')+'" opacity="'+(.08+r()*.19).toFixed(2)+'"/>'
     }
     if(trees && r()>.25)out+='<use href="#pine" transform="translate('+x+' '+(y+3)+') scale('+(trees*(r()+.15)).toFixed(2)+')" fill="'+fill+'"/>'
   })
 }
 ridge([[0,314],[125,230],[300,351],[493,255],[615,333],[811,208],[920,284]],'#765aa8',5,0,true)
 ridge([[0,470],[163,293],[364,420],[554,320],[700,380],[920,232]],'#4c4087',4,.16)
 ridge([[0,535],[242,418],[425,360],[532,268],[575,255],[646,173],[709,248],[796,353],[920,411]],'url(#land)',3,0,true)
 ridge([[0,394],[134,356],[341,489],[426,439],[620,387],[712,351],[900,433],[920,436]],'#292459',2,.25)
 ridge([[0,450],[306,540],[562,463],[675,462],[824,389],[920,325]],'#18193f',2,.43)
 const trail='M646 173C603 200 685 219 573 241S550 295 620 301S759 336 677 356S390 373 393 430S798 474 626 546S212 556 288 695'
 for(let [w,col] of [[34,'#a247ff'],[15,'#fe86ff'],[7,'url(#path)'],[2,'#fff']])out+='<path d="'+trail+'" stroke="'+col+'" stroke-width="'+w+'" fill="none" '+(w>8?'filter="url(#blur)" opacity=".7"':'')+'/>'
 out+='<path class="trail" d="'+trail+'" stroke="white" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 38"/>'
 for(let [x,y] of [[646,173],[535,254],[677,356],[393,430],[626,546]])out+='<g transform="translate('+x+' '+y+')"><circle r="52" fill="url(#shine)"/><ellipse rx="19" ry="6" fill="none" stroke="white"/><circle r="6" fill="#fff"/></g>'
 out+='<path d="M646 173V98" stroke="white" stroke-width="3"/><path class="flag" d="M647 100c25-16 39 13 64-2l-3 36c-23 15-45-13-61 1Z" fill="#a47aff" stroke="#ffe2ff" stroke-width="2"/><path stroke="white" stroke-width="2.5" fill="none" d="M668 111l-6 5 6 5m9-12-5 15m10-10 6 5-6 5"/>'
 ridge([[0,458],[138,413],[324,535],[476,604],[589,679],[920,734]],'#10112c',2,.58)
 ridge([[0,740],[420,696],[685,561],[729,498],[920,450]],'#0a0c21',2,.83)
 ridge([[0,555],[211,538],[484,690],[688,635],[920,520]],'#080a18',2,1.09)
 return out+'</svg>'
}
return {scene,icon}
})()


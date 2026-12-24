import {states,types,batch,csv} from './checker.mjs'
const $=id=>document.getElementById(id)
function add(parent,tag,text='',cls=''){
 const node=document.createElement(tag)
 node.textContent=text
 node.className=cls
 parent.append(node)
 return node
}
const colors=[['#194ed0','#e0eaff'],['#7234bc','#efe6ff'],['#00765f','#d8f6ee'],['#a15a00','#ffefd2'],['#b32864','#ffe3ef'],['#135e99','#ddf1ff']]
const company=[
 ['L','Listing status','Listed'],['17110','Industry code','17110'],['MH','State','Maharashtra'],
 ['1973','Incorporation year','1973'],['PLC','Company type','Public limited'],['019786','Registration no.','019786']
]
function example(isLLP){
 $('cin').setAttribute('aria-pressed',!isLLP)
 $('llp').setAttribute('aria-pressed',isLLP)
 $('fields').replaceChildren()
 $('code').replaceChildren()
 const parts=isLLP?[['AAA','Prefix','Three letters'],['-','Separator','Hyphen'],['1234','Serial number','Four digits']]:company
 parts.forEach(([key,label,value],i)=>{
   const row=add($('fields'),'div','','row')
   for(const parent of [$('code'),row]){
     const badge=add(parent,'b',key)
     badge.style.setProperty('--fg',colors[i][0])
     badge.style.setProperty('--bg',colors[i][1])
   }
   add(row,'span',label)
   add(row,'strong',value)
 })
 if(isLLP) add($('fields'),'p','An LLPIN identifies a limited liability partnership. It does not encode the state or incorporation year. Company listing status does not apply.')
}
example(false)
$('cin').onclick=()=>example(false)
$('llp').onclick=()=>example(true)
const dialog=document.querySelector('dialog')
$('guide').onclick=()=>dialog.showModal()
$('close').onclick=()=>dialog.close()
for(const [name,map] of Object.entries({types,states})){
 for(const key of Object.keys(map).sort()) add($(name),'div',key+' — '+map[key])
}
const input=$('ids')
let rows=[],filtered=[],page=0
const size=25
function gutter(){
 const start=Math.floor(input.scrollTop/29)
 $('numbers').textContent=Array.from({length:12},(_,i)=>start+i+1).join('\n')
 $('numbers').scrollTop=input.scrollTop%29
}
function edit(){
 const count=input.value.split('\n').filter(s=>s.trim()).length
 $('count').textContent=count+' identifier'+(count===1?'':'s')
 $('clear').disabled=!input.value
 $('results').hidden=true
 $('alert').textContent=''
 rows=filtered=[]
 $('rows').replaceChildren()
 gutter()
}
input.onscroll=gutter
input.oninput=edit
edit()
function fill(value){
 input.value=value
 input.scrollTop=input.scrollLeft=0
 edit()
 input.focus({preventScroll:true})
 input.setSelectionRange(0,0)
}
$('sampleBtn').onclick=()=>{
 if(input.value.trim()&&!confirm('Replace your current list with sample identifiers?'))return
 fill('L17110MH1973PLC019786\nAAA-1234\nU72900KA2020PTC123456\nU12345ZZ2022OPC000123\nABC1234')
}
$('clear').onclick=()=>fill('')
function render(){
 $('rows').replaceChildren()
 for(const r of filtered.slice(page*size,(page+1)*size)){
   const item=add($('rows'),'article')
   const bar=add(item,'div','','bar')
   const bad=r.errors.length>0
   add(bar,'div','#'+r.line+'  '+(r.id.length>90?r.id.slice(0,87)+'…':r.id),'identifier')
   add(bar,'b',bad?'Invalid':'Valid','status'+(bad?' bad':''))
   if(bad){
     add(item,'div',r.entity==='Unknown'?'Unrecognised format':r.entity==='LLP'?'LLPIN':'Company CIN','meta')
     r.errors.forEach(e=>add(item,'p',e,'error'))
   }else{
     const list=add(item,'dl')
     for(const [field,value] of Object.entries({Entity:r.entity,Listing:r.listing,State:r.state,Year:r.year,Type:r.type})){
       const cell=add(list,'div')
       add(cell,'dt',field)
       add(cell,'dd',value)
     }
   }
 }
 $('pages').hidden=filtered.length<=size
 $('prev').disabled=!page
 $('next').disabled=(page+1)*size>=filtered.length
 $('page').textContent=(page+1)+' / '+Math.ceil(filtered.length/size)
 $('download').textContent='Export CSV ('+filtered.length+') ↓'
}
function topResults(){
 $('heading').focus({preventScroll:true})
 $('results').scrollIntoView({block:'start'})
}
$('next').onclick=()=>{page++;render();topResults()}
$('prev').onclick=()=>{page--;render();topResults()}
$('run').onclick=()=>{
 rows=batch(input.value)
 if(!rows.length){
   $('alert').textContent='Enter at least one CIN or LLPIN, or try the sample.'
   input.focus()
   return
 }
 $('results').hidden=false
 $('filters').replaceChildren()
 for(const [name,list] of Object.entries({All:rows,Valid:rows.filter(r=>!r.errors.length),Invalid:rows.filter(r=>r.errors.length)})){
   const b=add($('filters'),'button',name+' ('+list.length+')')
   b.disabled=!list.length
   b.onclick=()=>{
     for(const btn of $('filters').children)btn.setAttribute('aria-pressed',btn===b)
     filtered=list
     page=0
     render()
   }
 }
 $('filters').firstChild.click()
 topResults()
}
input.onkeydown=e=>{
 if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();$('run').click()}
}
$('download').onclick=()=>{
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['\ufeff',csv(filtered)],{type:'text/csv;charset=utf-8'}))
 link.download='identifier-check.csv'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),10000)
}

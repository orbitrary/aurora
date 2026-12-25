document.addEventListener('alpine:init',()=>{
 const {Alpine}=window
 Alpine.data('navigation',()=>({
  open:false,
  get navClass(){return this.open?'enhanced shown':'enhanced'},
  get expanded(){return this.open?'true':'false'},
  toggleMenu(){this.open=!this.open},
  closeMenu(){this.open=false}
 }))
 Alpine.data('submenu',()=>({
   timer:null,
   enter(event){
     if(event.pointerType!=='mouse'||document.body.dataset.hover!=='yes'||!matchMedia('(hover:hover) and (min-width:59rem)').matches)return
     clearTimeout(this.timer)
     const branch=this.$el.querySelector(':scope > details')
     if(branch)branch.open=true
   },
   leave(event){
     if(event.pointerType!=='mouse'||document.body.dataset.hover!=='yes')return
     const item=this.$el
     this.timer=setTimeout(()=>{
      if(!item.contains(document.activeElement))item.querySelectorAll('details[open]').forEach(el=>el.open=false)
     },180)
   },
   blurMenu(event){
     const item=this.$el
     if(!item.contains(event.relatedTarget)&&!item.matches(':hover'))item.querySelectorAll('details[open]').forEach(el=>el.open=false)
   }
 }))
 Alpine.data('finder',()=>({
  launch(){
   const panel=this.$refs.panel
   const field=panel.querySelector('input:not([type=hidden])')
   if(panel.dataset.engine==='local'&&field){field.value='';field.dispatchEvent(new Event('input'))}
   panel.showModal()
   field?.focus()
  }
 }))

});
(() => {
 const $=(s,el=document)=>el.querySelector(s)
 const all=(s,el=document)=>[...el.querySelectorAll(s)]
 const openMenus=()=>all('.site-header details[open],.orb-secondary details[open]')
 document.addEventListener('click',e=>{
  for(const menu of openMenus())if(!menu.contains(e.target))menu.open=false
 })
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const toggle=$('.nav-toggle'), nav=$('#site-nav')
  const menus=openMenus()
  const outer=menus.find(menu=>menu.contains(document.activeElement))
  const mobileOpen=nav?.classList.contains('shown')&&toggle?.getClientRects().length
  if(mobileOpen&&(!outer||nav.contains(outer)))toggle.focus()
  else if(outer)$('summary',outer)?.focus()
  for(const menu of menus)menu.open=false
 })

 function bindFinder(){
  const nav=$('#site-nav')
  const finder=$('#site-search')
  if(finder && finder.dataset.engine==='local' && nav){
   const search=$('input[type=search]',finder), list=$('ul',finder)
   const links=all('a[href]',nav)
   const render=()=>{
    const q=search.value.toLocaleLowerCase().trim()
    list.replaceChildren()
    for(const link of links){
     if(!link.textContent.toLocaleLowerCase().includes(q))continue
     const li=document.createElement('li'), a=document.createElement('a')
     a.href=link.href;a.textContent=link.textContent;li.append(a);list.append(li)
    }
    $('p',finder).hidden=Boolean(list.childElementCount)
   }
   search.addEventListener('input',render)
   search.addEventListener('keydown',e=>{if(e.key==='Enter')$('a',list)?.click()})
   finder.addEventListener('click',e=>{if(e.target===finder)finder.close()})
  }
 }

 function track(links, headings, signal){
  if(!links.length)return
  let previous=-1,requested=false
  const update=()=>{
   let current=-1
   const end=window.scrollY>0 && window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2
   headings.forEach((h,i)=>{
    if(!h.getClientRects().length)return
    if(current===-1||end||h.getBoundingClientRect().top<=128)current=i
   })
   if(previous!==current){
    links[previous]?.removeAttribute('aria-current')
    links[current]?.setAttribute('aria-current','location')
    previous=current
   }
   requested=false
  }
  update()
  const schedule=()=>{if(!requested){requested=true;requestAnimationFrame(update)}}
  window.addEventListener('scroll',schedule,{passive:true,signal})
  window.addEventListener('resize',schedule,{signal})
  document.addEventListener('toggle',schedule,{capture:true,signal})
 }

 function contents(toc,signal){
  const depth=Number(toc.dataset.orbToc)
  const headings=all('.docs-main .orb-prose :is(h2,h3,h4,h5,h6)')
   .filter(h=>h.textContent.trim() && !h.closest('[data-no-toc],pre,code,template,textarea,script,style') && Number(h.tagName[1])<=depth)
  // Keep the server-rendered list intact unless a plugin or child changed the headings.
  const existing=all('a[href]',toc)
  if(existing.length===headings.length && existing.every((link,i)=>{
   const h=headings[i]
   return h.id && link.textContent===h.textContent.trim() && link.hash==='#'+encodeURIComponent(h.id)
  })){
   track(existing,headings,signal)
   return
  }
  toc.replaceChildren()
  const root=document.createElement('ol')
  const parents=[{level:1,items:root}]
  const links=headings.map(h=>{
   const label=h.textContent.trim()
   if(!h.id){
    const key=label.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'section'
    let id=key,n=2
    while(document.getElementById(id))id=key+'-'+n++
    h.id=id
   }
   const level=Number(h.tagName[1])
   while(parents.at(-1).level>=level)parents.pop()
   const parent=parents.at(-1)
   if(!parent.items){
    parent.items=document.createElement('ol')
    parent.item.append(parent.items)
   }
   const item=document.createElement('li'), a=document.createElement('a')
   a.href='#'+encodeURIComponent(h.id)
   a.textContent=label
   item.append(a)
   parent.items.append(item)
   parents.push({level,item})
   return a
  })
  if(links.length)toc.append(root)
  document.dispatchEvent(new Event('orb:outline'))
  track(links,headings,signal)
 }
 function copyControls(){
  if(document.body.dataset.copy==='yes'&&navigator.clipboard){
   const {copyLabel,copiedLabel,copyManually}=document.body.dataset
   for(const block of all('.orb-prose pre>code')){
    if(block.closest('.codesh-block')||block.parentElement.querySelector('.copy-text'))continue
    const button=document.createElement('button')
    button.type='button';button.className='copy-text orb-no-print'
    button.setAttribute('aria-live','polite')
    button.textContent=copyLabel
    button.onclick=async()=>{
     try{await navigator.clipboard.writeText(block.textContent);button.textContent=copiedLabel}
     catch{button.textContent=copyManually}
     setTimeout(()=>button.textContent=copyLabel,2200)
    }
    block.parentElement.append(button)
   }
  }
 }
 let page
 function initialise(){
  page?.abort()
  page=new AbortController()
  bindFinder()
  copyControls()
  if(matchMedia('(max-width:48rem)').matches)all('.docs-rail .doc-index').forEach(el=>el.open=false)
  if(matchMedia('(max-width:65rem)').matches)all('.doc-toc .doc-index').forEach(el=>el.open=false)
  const toc=$('[data-orb-toc]')
  if(toc)contents(toc,page.signal)
  const links=all('[data-orb-sections] a[href^="#orb-"]').filter(a=>document.getElementById(a.hash.slice(1)))
  track(links,links.map(a=>document.getElementById(a.hash.slice(1))),page.signal)
 }
 initialise()
 document.addEventListener('orb:ready',initialise)
})()

document.addEventListener('alpine:init',()=>{
 const {Alpine}=window
 Alpine.data('guestNotes',()=>({
  next:1,busy:false,more:true,failed:false,
  async loadPage(){
   if(this.busy||!this.more)return
   this.busy=true
   this.failed=false
   const cfg=this.$root.dataset
   try{
    const href=cfg.page.replace(/\/$/,'')+'/page'+cfg.separator+this.next
    const response=await fetch(href,{mode:'same-origin',headers:{Accept:'application/json'}})
    if(!response.ok)throw Error('HTTP '+response.status)
    const result=await response.json()
    const rows=Array.isArray(result.messages)?result.messages:Object.values(result.messages||{})
    for(const entry of rows){
     let item=document.createElement('blockquote'), p=document.createElement('p'),cite=document.createElement('cite')
     p.textContent=entry.text||''
     cite.textContent=(entry.author||'')+' · '+(entry.date||'')
     item.append(p,cite)
     this.$refs.entries.append(item)
    }
    this.more=++this.next*Number(result.itemsPerPage)<Number(result.totalAvailable)
   }catch{this.failed=true}
   finally{this.busy=false}
  }
 }))
})

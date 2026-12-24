document.addEventListener('alpine:init',()=>{
 const {Alpine}=window
 Alpine.data('navigation',()=>({
  open:false,
  get navClass(){return this.open?'shown':''},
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
 const toggle=$('.nav-toggle'), nav=$('#site-nav')
 const openMenus=()=>all('.site-header details[open]')
 document.addEventListener('click',e=>{
  for(const menu of openMenus())if(!menu.contains(e.target))menu.open=false
 })
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const menus=openMenus()
  // Closing every level leaves only the outer summary or the mobile toggle visible.
  const outer=menus.find(menu=>menu.contains(document.activeElement))
  const mobileOpen=nav?.classList.contains('shown')&&toggle?.getClientRects().length
  if(mobileOpen&&(!outer||nav.contains(outer)))toggle.focus()
  else if(outer)$('summary',outer)?.focus()
  for(const menu of menus)menu.open=false
 })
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
 if(matchMedia('(max-width:48rem)').matches)all('.docs-rail .doc-index').forEach(el=>el.open=false)
 if(matchMedia('(max-width:65rem)').matches)all('.doc-toc .doc-index').forEach(el=>el.open=false)
 const toc=$('[data-orb-toc]')
 if(toc){
  const headers=all('.docs-main .orb-prose :is(h2,h3)').filter(h=>h.textContent.trim())
  if(!headers.length)(toc.closest('.doc-toc')||toc).hidden=true
  else{
   const anchors=headers.map(h=>{
    const label=h.textContent.trim()
    if(!h.id){
     const key=label.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'abschnitt'
     let id=key,n=2
     while(document.getElementById(id))id=key+'-'+n++
     h.id=id
    }
    const a=document.createElement('a')
    a.href='#'+encodeURIComponent(h.id);a.textContent=label;a.className=h.tagName.toLowerCase()
    toc.append(a)
    return a
   })
   let previous=-1,requested=false
   const update=()=>{
    let current=0
    headers.forEach((h,i)=>{if(h.getBoundingClientRect().top<=128)current=i})
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)current=headers.length-1
    if(previous!==current){
     anchors[previous]?.removeAttribute('aria-current')
     anchors[current].setAttribute('aria-current','location')
     previous=current
    }
    requested=false
   }
   update()
   window.addEventListener('scroll',()=>{if(!requested){requested=true;requestAnimationFrame(update)}},{passive:true})
  }
 }
 if(document.body.dataset.copy==='yes'&&navigator.clipboard){
  const {copyLabel,copiedLabel,copyManually}=document.body.dataset
  for(const block of all('.orb-prose pre>code')){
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

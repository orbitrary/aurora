(() => {
 const root=document.documentElement
 const media=matchMedia('(prefers-color-scheme: dark)')
 const update=()=>root.classList.toggle('dark',root.dataset.mode==='dark'||(root.dataset.mode==='system'&&media.matches))
 if(root.dataset.modeSwitch==='yes'){
   try{
    const selected=localStorage.getItem('aurora.mode')
    if(['system','light','dark'].includes(selected))root.dataset.mode=selected
   }catch{ /* Storage may be disabled. Keep the configured mode. */ }
 }
 update()
 media.addEventListener('change',update)
 const bind=()=>{
  const select=document.querySelector('[data-select-mode]')
  if(!select)return
  select.value=root.dataset.mode
  select.addEventListener('change',()=>{
   root.dataset.mode=select.value
   try{localStorage.setItem('aurora.mode',select.value)}catch{ /* Apply the choice for this page only. */ }
   update()
  })
 }
 document.addEventListener('DOMContentLoaded',bind)
 document.addEventListener('orb:ready',bind)
})()

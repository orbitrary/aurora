// CSS handles keyframes and transitions. SMIL has an independent clock per outer SVG.
// Never fetch, parse or inject uploaded SVG documents into the page.
(() => {
 const root = document.documentElement
 const reduce = matchMedia('(prefers-reduced-motion: reduce)')
 const managed = new WeakSet()
 const animated = 'animate,animateMotion,animateTransform,animateColor,set'
 const images = 'img[data-svg-motion-src]'
 let printing = false
 const allowed = () => root.dataset.svgMotion === 'on' && !reduce.matches && !printing

 function syncSvg(svg) {
   if (!svg || svg.ownerSVGElement || typeof svg.pauseAnimations !== 'function') return
   if (allowed() && svg.dataset.svgMotion !== 'off') {
     if (managed.delete(svg)) svg.unpauseAnimations()
     return
   }
   if (managed.has(svg) || svg.animationsPaused?.() || !svg.querySelector(animated)) return
   svg.pauseAnimations()
   managed.add(svg)
   svg.setCurrentTime?.(0)
 }

 // Progressive enhancement for isolated SVG images. src is always the still fallback.
 const stills = new WeakMap()
 function syncImage(img) {
   if (img.hasAttribute('srcset') || img.closest('picture')) return
   if (!stills.has(img)) stills.set(img, img.getAttribute('src'))
   const still = stills.get(img)
   if (!still) return
   let src = still
   if (allowed()) {
     try {
       const url = new URL(img.dataset.svgMotionSrc, document.baseURI)
       if (url.origin === location.origin && /\.svg$/i.test(url.pathname)) src = url.href
     } catch { /* Leave the fallback in place. */ }
   }
   if (img.getAttribute('src') !== src) img.setAttribute('src',src)
 }
 function scan(node) {
   if (node.nodeType !== 1) return
   if (node.matches(images)) syncImage(node)
   node.querySelectorAll(images).forEach(syncImage)
   let svg = node.matches('svg') ? node : node.ownerSVGElement
   if (svg) {
     while (svg.ownerSVGElement) svg = svg.ownerSVGElement
     syncSvg(svg)
   } else {
     node.querySelectorAll('svg').forEach(syncSvg)
   }
 }
 const refresh = () => scan(root)
 refresh()
 reduce.addEventListener('change', refresh)
 window.addEventListener('beforeprint', () => {printing = true; refresh()})
 window.addEventListener('afterprint', () => {printing = false; refresh()})
 // Include dynamically inserted page and plugin fragments.
 new MutationObserver(records => {
   for (const record of records) {
     if (record.type === 'attributes') scan(record.target)
     else record.addedNodes.forEach(scan)
   }
 }).observe(root, {subtree:true, childList:true, attributes:true, attributeFilter:['data-svg-motion','data-svg-motion-src']})
})()

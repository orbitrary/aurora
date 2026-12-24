// Boost only the theme's own reading links. Preserve browser navigation for
// external editions, hashes, downloads, forms and pages with different assets.
(() => {
  // A plugin can already supply HTMX. Wait for deferred assets before deciding
  // whether to load the pinned local build. Leave plugin configuration alone.
  const reader = document.getElementById('orb-reader')
  if (!reader) return
  document.addEventListener('DOMContentLoaded', () => {
    if (window.htmx || document.querySelector('script[src*="/htmx."]')) return
    const script = document.createElement('script')
    script.src = reader.dataset.library
    const options = document.createElement('meta')
    options.name = 'htmx-config'
    options.content = JSON.stringify({allowEval:false,allowScriptTags:false,historyCacheSize:0,selfRequestsOnly:true})
    document.head.append(options, script)
  })
  const selector = '.docs-rail nav a, .doc-pager a, .chapter-grid a, .version-archive a'
  const metadata = 'link[rel="canonical"],link[hreflang],meta[name="description"],meta[property^="og:"],meta[name^="twitter:"],meta[name="robots"],script[data-orb-schema]'
  const scope = doc => doc.querySelector('[data-ys-open]')
    ? doc.querySelector('[data-ys-extra-params]')?.getAttribute('data-ys-extra-params') || 'site'
    : null
  const route = () => location.pathname + location.search
  const assets = doc => [...doc.querySelectorAll('script[src]:not([src*="/htmx."]),link[rel="stylesheet"]')]
    .map(node => node.src || node.href).join('\n')
  let current = route()
  let busy = false

  function replace(xhr, target, url) {
    const doc = new DOMParser().parseFromString(xhr.responseText, 'text/html')
    const reader = doc.getElementById('orb-reader')
    if (xhr.status !== 200 || xhr.responseURL !== url || !reader ||
        reader.querySelector('script,form:not(.orb-search,[method="dialog"]),.codesh-block') ||
        doc.documentElement.lang !== document.documentElement.lang || scope(doc) !== scope(document) ||
        assets(doc) !== assets(document)) {
      location.assign(url)
      return
    }
    history.pushState({orbReader:true}, '', url)
    current = route()
    document.title = doc.title
    document.documentElement.dataset.orbTheme = doc.documentElement.dataset.orbTheme
    document.head.querySelectorAll(metadata).forEach(item => item.remove())
    doc.head.querySelectorAll(metadata).forEach(item => document.head.append(item))
    window.htmx.swap(target, reader.outerHTML, {swapStyle:'outerHTML',settleDelay:0}, {
      afterSettleCallback() {
        document.dispatchEvent(new Event('orb:ready'))
        document.getElementById('content')?.focus({preventScroll:true})
        window.scrollTo({top:0,behavior:'instant'})
      }
    })
  }

  document.addEventListener('click', event => {
    const htmx = window.htmx
    if (!htmx?.version?.startsWith('2.')) return
    const link = event.target.closest(selector)
    if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin ||
        link.hash || event.defaultPrevented || event.button || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || busy) return
    const target = document.getElementById('orb-reader')
    if (!target) return
    event.preventDefault()
    const url = link.href
    busy = true
    target.setAttribute('aria-busy','true')
    htmx.ajax('GET', url, {
      source:link, target, handler:(_, response) => replace(response.xhr, target, url)
    }).catch(() => location.assign(url)).finally(() => {
      busy = false
      target.removeAttribute('aria-busy')
    })
  })
  // Restore from the server. No local snapshot of private documentation.
  window.addEventListener('popstate', () => {
    if (current !== route()) location.reload()
  })
})()

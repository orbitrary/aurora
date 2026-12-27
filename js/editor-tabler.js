// Load the icon rules only when someone opens the Tabler dialog. The original
// text input still works if the stylesheet or the Editor Pro extension is absent.
;(() => {
  let sequence = 0
  let catalogue
  function loadIcons(url) {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = url
      link.onerror = reject
      link.onload = () => {
        try {
          const names = new Set()
          for (const rule of link.sheet.cssRules) {
            const match = rule.selectorText?.match(/^\.ti-([a-z0-9-]+)::?before$/)
            if (match) names.add(match[1])
          }
          resolve(names)
        } catch (error) {
          reject(error)
        }
      }
      document.head.append(link)
    })
  }

  window.EditorPro?.registerAttributeType?.('aurora-tabler', {
    async mount(input, {config}) {
      if (!config.sheet) return
      let names
      try {
        catalogue ??= loadIcons(config.sheet)
        names = await catalogue
      } catch {
        catalogue = null
        return
      }
      if (!input.isConnected || !names.size) return

      const suggestions = document.createElement('datalist')
      suggestions.id = 'orb-tabler-' + ++sequence
      const preview = document.createElement('span')
      preview.setAttribute('aria-hidden', 'true')
      preview.style.cssText = 'font-size:1.5rem;margin-inline-start:.5rem;vertical-align:middle'
      input.style.width = 'calc(100% - 3rem)'
      input.style.boxSizing = 'border-box'
      input.setAttribute('list', suggestions.id)
      input.setAttribute('aria-label', config.title)
      input.after(preview, suggestions)

      function refresh() {
        const value = input.value
        preview.className = names.has(value) ? 'ti ti-' + value : ''
        const query = value.toLowerCase()
        const options = []
        for (const name of names) {
          if (name.includes(query)) options.push(new Option(name, name))
          if (options.length === 40) break
        }
        suggestions.replaceChildren(...options)
      }
      input.addEventListener('input', refresh)
      refresh()
    }
  })
})()

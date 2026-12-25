// Without JS, both API examples and editorial panels remain visible as ordinary sections.
(() => {
  let sequence = 0

  function activate(tab) {
    for (const button of tab.parentElement.children) {
      const selected = button === tab
      button.setAttribute('aria-selected', String(selected))
      button.tabIndex = selected ? 0 : -1
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected
    }
  }

  function enhance(group) {
    const panels = [...group.querySelectorAll(':scope > [data-orb-panel]')]
    const labels = panels.map(panel => panel.querySelector(':scope > .orb-tab-title')?.textContent.trim())
    if (panels.length < 2 || labels.some(title => !title)) return
    const list = document.createElement('div')
    list.setAttribute('role', 'tablist')
    list.setAttribute('aria-label', group.getAttribute('aria-label'))
    panels.forEach((panel, index) => {
      const tab = document.createElement('button')
      tab.type = 'button'
      tab.textContent = labels[index]
      do {
        tab.id = 'orb-tab-' + ++sequence
      } while (document.getElementById(tab.id) || document.getElementById(tab.id + '-panel'))
      if (!panel.id) panel.id = tab.id + '-panel'
      panel.tabIndex = 0
      panel.setAttribute('role', 'tabpanel')
      panel.setAttribute('aria-labelledby', tab.id)
      tab.setAttribute('role', 'tab')
      tab.setAttribute('aria-controls', panel.id)
      list.append(tab)
    })
    group.prepend(list)
    group.setAttribute('data-tabs-ready', '')
    activate(list.firstElementChild)
  }

  // Delegation also covers restored history fragments, whose original listeners are gone.
  const selector = '[data-tabs-ready] > [role="tablist"] > [role="tab"]'
  document.addEventListener('click', event => {
    const tab = event.target.closest(selector)
    if (tab) activate(tab)
    // Reopening the current fragment after switching tabs does not fire hashchange.
    const link = event.target.closest('a[href^="#"]')
    if (link && link.hash === location.hash && !event.defaultPrevented && !event.ctrlKey &&
        !event.metaKey && !event.altKey && !event.shiftKey && !link.target) showTarget()
  })
  document.addEventListener('keydown', event => {
    const tab = event.target.closest(selector)
    if (!tab) return
    const list = tab.parentElement
    let next
    switch (event.key) {
      case 'ArrowRight': next = tab.nextElementSibling || list.firstElementChild; break
      case 'ArrowLeft': next = tab.previousElementSibling || list.lastElementChild; break
      case 'Home': next = list.firstElementChild; break
      case 'End': next = list.lastElementChild; break
      default: return
    }
    event.preventDefault()
    activate(next)
    next.focus()
  })

  function fragment() {
    const raw = location.hash.slice(1)
    if (!raw) return null
    // Keep literal percent signs in authored IDs. A malformed escape must not stop tab setup.
    const exact = document.getElementById(raw)
    if (exact) return exact
    try {
      return document.getElementById(decodeURIComponent(raw))
    } catch {
      return null
    }
  }

  function showTarget() {
    const target = fragment()
    if (!target) return
    let changed = false
    for (let node = target; node; node = node.parentElement) {
      if (node.matches('[data-tabs-ready] > [data-orb-panel][hidden]')) {
        const tab = document.getElementById(node.getAttribute('aria-labelledby'))
        if (tab) activate(tab)
        changed = true
      }
      if (node.matches('.orb-accordion details:not([open]), .orb-files details:not([open])')) {
        node.open = true
        changed = true
      }
    }
    if (changed) target.scrollIntoView()
  }

  function initialise() {
    document.querySelectorAll('[data-orb-tabs]:not([data-tabs-ready])').forEach(enhance)
    showTarget()
  }

  document.addEventListener('orb:ready', initialise)
  document.addEventListener('orb:outline', showTarget)
  window.addEventListener('hashchange', showTarget)
  initialise()
})()

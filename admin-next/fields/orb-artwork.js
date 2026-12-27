// Admin 2 supplies the tag, translated options and saved value through its field component API.
(() => {
  const tag = window.__GRAV_FIELD_TAG
  if (!tag || customElements.get(tag)) return

  const i18n = window.__GRAV_I18N

  function element(name, text) {
    const node = document.createElement(name)
    if (text) node.textContent = text
    return node
  }

  class ArtworkField extends HTMLElement {
    #field
    #value
    #select = element('select')
    #summary = element('summary')
    #search = element('input')
    #source = element('select')
    #dark = element('input')
    #darkLabel = document.createTextNode('')
    #grid = element('div')
    #more = element('button')
    #limit = 12
    #unsubscribe

    set field(field) {
      this.#field = field
      this.#refresh()
    }

    set value(value) {
      this.#value = value
      this.#sync()
    }

    get value() {
      return this.#value
    }

    connectedCallback() {
      if (!this.shadowRoot) this.#mount()
      this.#unsubscribe = i18n?.subscribe?.(() => this.#refresh())
      this.#refresh()
    }

    disconnectedCallback() {
      this.#unsubscribe?.()
    }

    #mount() {
      const root = this.attachShadow({mode: 'open'})
      const panel = element('details')
      const controls = element('div')
      const theme = element('label')
      this.#search.type = 'search'
      this.#dark.type = 'checkbox'
      theme.append(this.#dark, this.#darkLabel)
      controls.append(this.#search, this.#source, theme)
      this.#more.type = 'button'
      this.#grid.className = 'grid'
      panel.append(this.#summary, controls, this.#grid, this.#more)
      root.append(element('style', styles), this.#select, panel)
      this.#select.onchange = () => this.#choose(this.#select.value)
      this.#search.oninput = this.#source.onchange = () => this.#draw(12)
      this.#dark.onchange = () => this.#draw()
      panel.ontoggle = () => panel.open ? this.#draw() : this.#grid.replaceChildren()
      this.#more.onclick = () => this.#draw(this.#limit + 12)
    }

    #refresh() {
      if (!this.shadowRoot || !this.#field) return
      const {options, label, artwork, disabled, readonly} = this.#field
      const browse = i18n?.t('ORB.UI.BROWSE_ARTWORK')
      this.#select.disabled = Boolean(disabled || readonly)
      this.#select.setAttribute('aria-label', label || browse || '')
      this.#select.replaceChildren(...options.map(item => new Option(item.label, item.value)))
      this.#sync()
      const panel = this.#grid.closest('details')
      panel.hidden = this.#select.disabled || !i18n
      if (panel.hidden) return
      this.#summary.textContent = browse
      this.#search.placeholder = i18n.t('ORB.UI.SEARCH_ARTWORK')
      this.#search.setAttribute('aria-label', this.#search.placeholder)
      const all = i18n.t('ORB.UI.ALL_SOURCES')
      this.#source.setAttribute('aria-label', all)
      this.#darkLabel.textContent = i18n.t('ORB.UI.DARK_PREVIEWS')
      this.#more.textContent = i18n.t('ORB.UI.SHOW_MORE')
      const selected = this.#source.value
      const sources = [...new Set(Object.values(artwork).map(entry => entry.owner))]
      this.#source.replaceChildren(new Option(all, ''),
        ...sources.map(source => new Option(this.#caption(source), source)))
      if (sources.includes(selected)) this.#source.value = selected
      this.#source.hidden = sources.length < 2
      if (panel.open) this.#draw()
    }

    #caption(source) {
      return source === 'site' ? i18n.t('ORB.UI.SITE_ARTWORK') : source
    }

    #sync() {
      if (!this.#field || !this.shadowRoot) return
      const id = String(this.#value ?? this.#field.default ?? '')
      // Keep stale IDs visible until the author deliberately chooses a replacement.
      this.#select.querySelector('[data-missing]')?.remove()
      this.#select.value = id
      if (id && this.#select.selectedIndex < 0) {
        const missing = new Option(id, id, true, true)
        missing.dataset.missing = ''
        this.#select.add(missing)
      }
      for (const tile of this.#grid.querySelectorAll('button')) {
        tile.setAttribute('aria-pressed', String(tile.value === id))
      }
    }

    #choose(id) {
      if (id === this.#value || this.#select.disabled) return
      this.value = id
      this.dispatchEvent(new CustomEvent('change', {detail: id, bubbles: true}))
    }

    #draw(limit = this.#limit) {
      this.#limit = limit
      const words = this.#search.value.toLowerCase().trim().split(/\s+/)
      const owner = this.#source.value
      const {options, artwork} = this.#field
      const matches = options.filter(({value, label}) => {
        const entry = artwork[value]
        return entry && (!owner || entry.owner === owner)
          && words.every(word => (label + ' ' + value).toLowerCase().includes(word))
      })
      this.#grid.classList.toggle('dark', this.#dark.checked)
      this.#grid.replaceChildren(...matches.slice(0, limit).map(item => this.#tile(item)))
      this.#more.hidden = matches.length <= limit
      if (!matches.length) this.#grid.textContent = i18n.t('ORB.UI.NO_MATCHING_ARTWORK')
      this.#sync()
    }

    #tile(item) {
      const {owner, url, dark} = this.#field.artwork[item.value]
      const tile = element('button')
      tile.type = 'button'
      tile.value = item.value
      const image = element('img')
      image.loading = 'lazy'
      image.alt = ''
      image.onerror = () => { image.hidden = true }
      image.src = this.#dark.checked && dark ? dark : url
      tile.append(image, element('span', item.label), element('small', this.#caption(owner)))
      tile.onclick = () => this.#choose(tile.value)
      return tile
    }
  }

  const styles = [
    ':host{display:block;min-width:0}select,input,button{box-sizing:border-box;font:inherit;color:inherit;',
    'padding:.45rem;border:1px solid currentColor;border-radius:.4rem;background:transparent;max-width:100%}',
    'select{width:100%;text-overflow:ellipsis}option{color:CanvasText;background:Canvas}',
    'summary,button{cursor:pointer}summary{padding:.5rem 0;text-decoration:underline}',
    'div{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;margin-bottom:.6rem}',
    'div select,input[type=search]{flex:1 1 11rem;width:auto;min-width:0}label{white-space:nowrap}',
    '.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,11rem),1fr));align-items:stretch}',
    'span,small{display:block;overflow-wrap:anywhere}small{opacity:.8}',
    'img{width:100%;height:6rem;object-fit:contain;background:#f8fafc;border-radius:.2rem}',
    '.dark img{background:#101d33}button[aria-pressed=true]{box-shadow:inset 0 0 0 2px currentColor}',
    ':focus-visible,button:hover{outline:2px solid currentColor;outline-offset:2px}'
  ].join('')
  customElements.define(tag, ArtworkField)
})()

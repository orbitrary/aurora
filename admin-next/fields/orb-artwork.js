// Admin 2 supplies the tag, translated options and saved value through its field component API.
(() => {
  const tag = window.__GRAV_FIELD_TAG
  if (!tag || customElements.get(tag)) return

  const en = {
    browse: 'Browse artwork', search: 'Search by title or ID', sources: 'All sources',
    dark: 'Dark previews', more: 'Show more', empty: 'No matching artwork', site: 'Site artwork'
  }
  const de = {
    browse: 'Motive ansehen', search: 'Titel oder ID suchen', sources: 'Alle Quellen',
    dark: 'Dunkle Vorschau', more: 'Mehr anzeigen', empty: 'Keine passenden Motive', site: 'Eigene Motive'
  }

  function element(name, text) {
    const node = document.createElement(name)
    if (text) node.textContent = text
    return node
  }

  class ArtworkField extends HTMLElement {
    #field
    #value
    #select = element('select')
    #search = element('input')
    #source = element('select')
    #dark = element('input')
    #grid = element('div')
    #more = element('button')
    #limit = 12
    #strings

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
      if (this.shadowRoot) return
      const root = this.attachShadow({mode: 'open'})
      const language = window.__GRAV_I18N?.locale || document.documentElement.lang
      this.#strings = language.startsWith('de') ? de : en
      const panel = element('details')
      const controls = element('div')
      const theme = element('label')
      this.#search.type = 'search'
      this.#search.placeholder = this.#strings.search
      this.#search.setAttribute('aria-label', this.#strings.search)
      this.#source.setAttribute('aria-label', this.#strings.sources)
      this.#dark.type = 'checkbox'
      theme.append(this.#dark, this.#strings.dark)
      controls.append(this.#search, this.#source, theme)
      this.#more.type = 'button'
      this.#more.textContent = this.#strings.more
      this.#grid.className = 'grid'
      panel.append(element('summary', this.#strings.browse), controls, this.#grid, this.#more)
      root.append(element('style', styles), this.#select, panel)
      this.#select.onchange = () => this.#choose(this.#select.value)
      this.#search.oninput = this.#source.onchange = () => this.#draw(12)
      this.#dark.onchange = () => this.#draw()
      panel.ontoggle = () => panel.open ? this.#draw() : this.#grid.replaceChildren()
      this.#more.onclick = () => this.#draw(this.#limit + 12)
      this.#refresh()
    }

    #refresh() {
      if (!this.shadowRoot || !this.#field) return
      const {options, label, artwork, disabled, readonly} = this.#field
      this.#select.disabled = Boolean(disabled || readonly)
      this.#select.setAttribute('aria-label', label || this.#strings.browse)
      this.#select.replaceChildren(...options.map(item => new Option(item.label, item.value)))
      const sources = [...new Set(Object.values(artwork).map(entry => entry.owner))]
      this.#source.replaceChildren(new Option(this.#strings.sources, ''),
        ...sources.map(source => new Option(this.#caption(source), source)))
      this.#source.hidden = sources.length < 2
      this.#grid.closest('details').hidden = this.#select.disabled
      this.#sync()
      if (this.#grid.closest('details').open) this.#draw()
    }

    #caption(source) {
      return source === 'site' ? this.#strings.site : source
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
      if (!matches.length) this.#grid.textContent = this.#strings.empty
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

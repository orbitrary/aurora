'use strict'

function brandFiles(id, translate) {
  const slots = {
    logo: 'Logo',
    wordmark: 'Wordmark|Wortmarke',
    logo_dark: 'Logo in dark mode|Logo im Dunkelmodus',
    wordmark_dark: 'Wordmark in dark mode|Wortmarke im Dunkelmodus',
    favicon: 'Favicon',
    apple_touch: 'Apple Touch Icon'
  }
  const formats = {favicon: ['.svg', '.png', '.ico'], apple_touch: ['.png']}
  const files = {}
  for (const [slot, caption] of Object.entries(slots)) {
    files['brand_files.' + slot] = {
      type: 'file', label: translate(caption), destination: 'user://images/' + id + '/brand/' + slot,
      multiple: false, avoid_overwriting: true, filesize: 2,
      accept: formats[slot] ?? ['.svg', '.png', '.webp', '.jpg', '.jpeg']
    }
  }
  return files
}

// Only the colour roles are part of the schema. PHP discovers the installed palettes.
function colors(text, mode, roles) {
  const fields = {}
  for (const key of Object.keys(roles)) {
    const role = key.slice(4)
    fields['overrides.' + mode + '.' + role] = text('--color-' + role, '#RRGGBB')
  }
  return fields
}

module.exports = function settings(fields, theme, roles) {
  const {translate, text, area, number, toggle, select, picker, links, blank, profiles, styles} = fields
  const fonts = ['sans', 'heading', 'heading-hero', 'serif', 'mono']
  return {
    'Identity|Identität': {
      brand: text('Site label|Markenname'),
      palette: picker('Palette', 'palette', theme.id),
      mode: select('Colour mode|Farbmodus', {system: 'System', light: 'Light|Hell', dark: 'Dark|Dunkel'}, 'system'),
      allow_mode: toggle('Allow brightness switch|Moduswechsel erlauben'),
      profile: select('Typography|Lesesatz', profiles, 'standard'),
      home_hero: picker('Home panorama|Panorama der Startseite', 'hero', '', blank),
      default_art: picker('Default panorama|Standardpanorama', 'hero', theme.panorama),
      svg_motion: {
        ...toggle('Enable SVG animations|SVG-Animationen aktivieren', false),
        help: translate('Loop theme artwork and allow supported inline SVG animations. Respects reduced motion.'
          + '|Theme-Motive wiederholen sich. Unterstützte eingebettete SVGs dürfen sich bewegen. Reduzierte Bewegung hat Vorrang.')
      },
      empty_style: select('Empty states|Leere Ansichten', styles, 'illustration'),
      show_title: toggle('Show page title|Seitentitel anzeigen', false)
    },
    'Logos and icons|Logos und App-Symbole': {
      brand_text: {
        ...text('Logo text|Logotext'),
        help: translate('Appears to the right of the logo. Leave empty to use the site label.'
          + '|Steht rechts neben dem Logo. Leer lassen für den Markennamen.')
      },
      brand_font: select('Logo font|Schrift für den Logotext', {
        heading: 'Theme heading|Überschrift des Themes', space: 'Space Grotesk', nunito: 'Nunito Sans',
        sora: 'Sora', bricolage: 'Bricolage Grotesque', serif: 'Cormorant Garamond',
        noto: 'Noto Sans', mono: 'IBM Plex Mono', pixels: 'Silkscreen'
      }, 'space'),
      brand_layout: select('Header branding|Marke in der Kopfzeile', {
        auto: 'Automatic|Automatisch', logo: 'Logo', wordmark: 'Wordmark|Wortmarke',
        both: 'Logo and wordmark|Logo und Wortmarke', label: 'Logo and text|Logo und Text', text: 'Text'
      }, 'auto'),
      brand_height: {...number('Image height in px|Bildhöhe in px', 16, 64), default: 34},
      ...brandFiles(theme.id, translate),
      brand_wordmark: toggle('Use built-in wordmark as fallback|Mitgelieferte Wortmarke als Ersatz')
    },
    Navigation: {
      announcement: text('Announcement|Hinweiszeile'),
      header_sticky: toggle('Sticky header|Kopfzeile fixieren'),
      nav_depth: select('Depth|Menüebenen', {1: 1, 2: 2, 3: 3, 4: 4, 5: 5}, 3),
      hover_menu: toggle('Expand on hover|Bei Mauszeigerkontakt aufklappen'),
      show_languages: toggle('Language menu|Sprachmenü'),
      search: select('Search|Suche', {
        auto: 'Automatic|Automatisch', yeti: 'YetiSearch Pro', simplesearch: 'SimpleSearch',
        tntsearch: 'TNTSearch', local: 'Navigation', off: 'Off|Aus'
      }, 'auto'),
      breadcrumbs: toggle('Breadcrumbs|Seitenpfad')
    },
    'Footer|Fußzeile': {
      'footer.enabled': toggle('Enable footer|Fußzeile aktivieren'),
      'footer.since': number('First year|Startjahr', 1, 9999),
      'footer.content': area('Content with Twig variables|Inhalt mit Twig-Variablen'),
      'footer.format': select('Format', {markdown: 'Markdown', html: 'HTML'}, 'markdown'),
      'footer.route': text('Page route|Seitenroute', '/footer'),
      'footer.partial': text('Twig partial|Twig-Teilvorlage', 'partials/credits.html.twig'),
      footer_links: links('Links')
    },
    'Documentation|Dokumentation': {
      docs_root: text('Root route|Stammroute'),
      docs_toc: toggle('Table of contents|Inhaltsverzeichnis'),
      docs_versions: links('Versions|Versionen'),
      edit_url: text('Edit base URL|Basis-URL für Bearbeitungslinks'),
      copy_code: toggle('Copy code|Code kopieren')
    },
    Plugins: {
      comments: select('Comments|Kommentare', {auto: 'Automatic|Automatisch', manual: 'Comments Pro', free: 'Comments'}, 'auto'),
      'widgets.archives': toggle('Archives|Archiv', false),
      'widgets.taxonomy': toggle('Tags|Stichwörter', false),
      'widgets.related': toggle('Related pages|Verwandte Seiten'),
      'widgets.readingtime': toggle('Reading time|Lesezeit'),
      'widgets.feeds': toggle('RSS discovery|RSS-Verweis'),
      tabler: toggle('Load Tabler font|Tabler-Schrift laden', false),
      custom_css: text('Additional CSS|Zusätzliches CSS', 'user://assets/custom.css')
    },
    'Customisation|Anpassungen': {
      'overrides.width': number('Content width in rem|Inhaltsbreite in rem', 35, 112),
      'overrides.scale': number('Type scale in percent|Schriftgröße in Prozent', 85, 140),
      'overrides.radius': number('Corner radius in px|Eckenradius in px', 0, 48),
      ...Object.fromEntries(fonts.map(font => ['overrides.fonts.' + font, text('Font ' + font + '|Schrift ' + font)]))
    },
    'Light|Hell': colors(text, 'light', roles.light),
    'Dark|Dunkel': colors(text, 'dark', roles.dark)
  }
}

'use strict'

const {text: families, emoji} = require('../dependencies/fonts.cjs')
const sorted = Object.entries(families).sort((a, b) => a[1].localeCompare(b[1], 'en'))

// Logo settings store stable IDs. Text roles store CSS family names, including site-defined names in YAML.
function fontFields({select, text, translate}, role, label) {
  const logo = role === 'logo'
  const field = logo ? 'brand_font' : 'overrides.fonts.' + role
  const custom = logo ? 'brand_font_custom' : 'overrides.custom_fonts.' + role
  const options = {'': 'Theme default|Theme-Standard'}
  if (logo) options.heading = 'Theme heading|Überschrift des Themes'
  for (const [id, family] of sorted) options[logo ? id : family] = family
  options[':custom'] = 'Custom|Benutzerdefiniert'
  return {
    [field]: select(label, options, ''),
    ['custom_font_' + role]: {
      type: 'conditional', condition: field + " == ':custom'",
      fields: {
        [custom]: {
          ...text('Custom font family|Eigene Schriftfamilie'),
          help: translate('Enter one family name without quotes. Provide the font locally or in Additional CSS.'
            + '|Einen Familiennamen ohne Anführungszeichen eingeben. Die Schrift muss lokal oder über zusätzliches CSS verfügbar sein.')
        }
      }
    }
  }
}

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
  const {translate, text, area, number, toggle, select, picker, list, links, blank, profiles, styles} = fields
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
      show_title: toggle('Show page title|Seitentitel anzeigen', false),
      sharing_metadata: toggle('Social previews and structured data|Linkvorschau und strukturierte Daten', false)
    },
    'Logos and icons|Logos und App-Symbole': {
      brand_text: {
        ...text('Logo text|Logotext'),
        help: translate('Appears to the right of the logo. Leave empty to use the site label.'
          + '|Steht rechts neben dem Logo. Leer lassen für den Markennamen.')
      },
      ...fontFields(fields, 'logo', 'Logo font|Schrift für den Logotext'),
      brand_layout: select('Header branding|Marke in der Kopfzeile', {
        auto: 'Automatic|Automatisch', logo: 'Logo', wordmark: 'Wordmark|Wortmarke',
        both: 'Logo and wordmark|Logo und Wortmarke', label: 'Logo and text|Logo und Text', text: 'Text'
      }, 'auto'),
      brand_height: {...number('Image height in px|Bildhöhe in px', 16, 64), default: 34},
      ...brandFiles(theme.id, translate),
      brand_wordmark: toggle('Use built-in wordmark as fallback|Mitgelieferte Wortmarke als Ersatz')
    },
    Navigation: {
      announcements: list('Announcements|Hinweiszeilen', {
        enabled: toggle('Enabled|Aktiv'),
        text: text('Message|Nachricht'),
        tone: select('Tone|Farbe', {info: 'Notice|Hinweis', warning: 'Warning|Warnung', plain: 'Neutral'}, 'info'),
        route: text('Page route|Seitenroute', '/docs'),
        descendants: toggle('Include descendants|Unterseiten einschließen', false),
        action: text('Link label|Linktext'), url: text('Destination|Ziel')
      }),
      menu_links: links('Extra menu links|Zusätzliche Menülinks'),
      secondary_links: links('Secondary navigation|Zusatznavigation'),
      account_menu: toggle('Show account menu|Kontomenü anzeigen', false),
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
      footer_links: links('Links'),
      social_links: list('Social profiles|Soziale Profile', {
        title: text('Title|Titel'), url: text('URL'), icon: picker('Icon|Symbol', 'icon', '', blank)
      })
    },
    'Documentation|Dokumentation': {
      docs_root: text('Root route|Stammroute'),
      docs_toc: toggle('Table of contents|Inhaltsverzeichnis'),
      docs_toc_depth: select('Deepest heading|Tiefste Überschrift', {2: 'H2', 3: 'H3', 4: 'H4', 5: 'H5', 6: 'H6'}, 3),
      docs_toc_position: select('Contents position|Position des Inhaltsverzeichnisses', {
        right: 'Right|Rechts', left: 'Left|Links', above: 'Above article|Über dem Artikel'
      }, 'right'),
      docs_width: select('Article width|Artikelbreite', {
        compact: 'Compact|Kompakt', standard: 'Standard', wide: 'Wide|Breit'
      }, 'standard'),
      docs_auto_versions: toggle('Discover version folders|Versionsordner erkennen', false),
      docs_redirect: toggle('Redirect unversioned paths|Pfade ohne Version weiterleiten', false),
      docs_scoped_search: toggle('Search the current manual and version|Aktuelles Handbuch und Version durchsuchen'),
      docs_htmx: toggle('Use HTMX for documentation navigation|HTMX für die Dokumentationsnavigation verwenden', false),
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
      ...fontFields(fields, 'sans', 'Body text|Fließtext'),
      ...fontFields(fields, 'heading', 'Headings|Überschriften'),
      ...fontFields(fields, 'heading-hero', 'Hero titles|Hero-Überschriften'),
      ...fontFields(fields, 'serif', 'Quotations|Zitate'),
      ...fontFields(fields, 'mono', 'Code font|Schrift für Code'),
      emoji_font: {
        ...select('Emoji font|Emoji-Schrift', emoji, 'color'),
        help: translate('Applies across all text styles, including inline font changes.'
          + '|Gilt für alle Textstile und auch bei Schriftwechseln im Text.')
      }
    },
    'Light|Hell': colors(text, 'light', roles.light),
    'Dark|Dunkel': colors(text, 'dark', roles.dark)
  }
}

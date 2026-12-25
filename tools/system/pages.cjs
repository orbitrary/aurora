'use strict'

// Each definition supplies the page title, the theme tab fields and, for raw
// HTML layouts only, a replacement for the editor's main content field.
module.exports = function pages(fields) {
  const {translate, text, area, number, toggle, select, picker, list, links, blank, profiles, styles} = fields
  const title = 'Title|Titel'
  const summary = 'Description|Beschreibung'
  const href = 'Destination|Ziel'
  const kicker = text('Eyebrow|Rubrik')
  const inherit = 'Inherit|Erben'
  const choice = label => select(label, {'': inherit, 1: 'Yes|Ja', 0: 'No|Nein'}, '')
  const profile = select('Typography|Lesesatz', {'': inherit, ...profiles}, '')
  const appearance = {
    'orb.palette': picker('Palette', 'palette', '', {'': inherit, default: 'Site default|Website-Standard'}),
    'orb.inherit_palette': toggle('Apply pin to descendants|Farbwahl an Unterseiten vererben'),
    'orb.footer': choice('Show footer|Fußzeile anzeigen'),
    'orb.profile': profile
  }
  const common = {
    ...appearance,
    'orb.header': choice('Show header|Kopfzeile anzeigen'),
    'orb.navigation': choice('Show main menu|Hauptmenü anzeigen'),
    'orb.search': choice('Show search control|Suche anzeigen'),
    'orb.breadcrumbs': choice('Show breadcrumbs|Seitenpfad anzeigen')
  }
  const discussion = {'orb.comments.enabled': choice('Show theme comment area|Kommentarbereich des Themes anzeigen')}
  const hero = {
    'hero.art': picker('Panorama', 'hero', '', {
      '': 'Automatic|Automatisch', '-off': 'Hide hero|Hero ausblenden',
      '-text': 'Text only|Nur Text', '-media': 'Page image|Seitenbild'
    }),
    'hero.image': {
      type: 'filepicker', label: translate('Image from page media|Bild aus Seitenmedien'), folder: 'self@',
      preview_images: true, accept: ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg']
    },
    'hero.alt': text('Image description|Bildbeschreibung'),
    'hero.kicker': kicker,
    'hero.title': text('Hero title|Panoramatitel'),
    'hero.body': area('Introduction|Einleitung'),
    'hero.action': text('Button label|Schaltflächentext'),
    'hero.url': text(href)
  }
  const illustration = picker('Illustration', 'illustration', '', blank)
  const icon = picker('Icon|Symbol', 'icon', '', blank)
  const action = {action: text('Link label|Linktext'), url: text(href)}
  const state = {
    'orb.state': picker('Empty state|Leere Ansicht', 'state', '', blank),
    'orb.style': select('Style|Darstellung', {'': inherit, ...styles}, ''),
    'orb.state_title': text('Custom title|Eigener Titel'),
    'orb.state_body': area(summary),
    'orb.state_action': action.action,
    'orb.url': action.url
  }
  const documentation = {
    ...common, ...discussion,
    'orb.versions': links('Project versions|Projektversionen'),
    'orb.docs_root': text('Section route|Kapitelwurzel'),
    'orb.auto_versions': choice('Discover version folders|Versionsordner erkennen'),
    'orb.redirect_unversioned': choice('Redirect unversioned paths|Pfade ohne Version weiterleiten'),
    'orb.toc': choice('Table of contents|Inhaltsverzeichnis'),
    'orb.edit': text('Edit link|Bearbeitungslink'),
    'orb.version': text('Version')
  }
  if (fields.chapterEndLabel) documentation['orb.chapter_end'] = choice(fields.chapterEndLabel)
  const handbook = {...documentation, 'orb.description': area(summary)}
  const sheet = {
    ...appearance,
    'sheet.lang': text('Document language|Dokumentsprache', 'en'),
    'sheet.noindex': toggle('Exclude from search engines|Von Suchmaschinen ausschließen', false)
  }
  const raw = {
    type: 'textarea', rows: 18, label: translate('Body HTML|Inhalt als HTML'),
    help: translate('Enter body content only. Disable Markdown processing for plain HTML.'
      + '|Nur den Body-Inhalt eintragen. Für reines HTML die Markdown-Verarbeitung deaktivieren.')
  }
  const anchor = {
    anchor: text('Anchor|Sprungmarke'),
    in_nav: toggle('Include in section links|In Abschnittsnavigation anzeigen')
  }
  const show = toggle('Show title|Titel anzeigen')
  const standard = {...anchor, show_title: show, kicker, 'orb.profile': profile}
  const cols = select('Columns|Spalten', {2: 2, 3: 3, 4: 4}, 3)
  const media = {illustration, image: text('Local image|Lokales Bild'), alt: text('Alternative text|Alternativtext')}
  const caption = text('Caption|Bildunterschrift')
  const detail = {name: text('Name'), type: text('Type|Typ')}
  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']
  const endpoint = {
    'api.method': select('HTTP', Object.fromEntries(methods.map(method => [method, method])), 'GET'),
    'api.path': text('Path|Pfad'),
    'api.description': area(summary),
    'api.parameters': list('Parameters|Parameter', {
      ...detail, required: toggle('Required|Erforderlich', false), description: area(summary)
    }),
    'api.response_codes': list('Responses|Antworten', {
      code: text('Status'), ...detail, description: area(summary)
    }),
    'api.request_example': area('Request example|Beispielanfrage'),
    'api.response_example': area('Response example|Beispielantwort')
  }
  const order = select('Direction|Richtung', {asc: 'Ascending|Aufsteigend', desc: 'Descending|Absteigend'}, 'desc')

  return {
    ...require('./projects.cjs')({...fields, common, discussion, hero}),
    ...require('./reference.cjs')({...fields, handbook}),
    status: ['Service status|Dienststatus', {
      ...common, ...discussion, ...hero,
      'status.services': list('Services|Dienste', {
        id: text('Service ID|Dienst-ID'), title: text(title)
      }),
      'status.checked': text('Last manual check in UTC|Letzte manuelle Prüfung in UTC', 'YYYY-MM-DD HH:MM'),
      'status.hours': {...number('Check valid for hours|Prüfung gültig in Stunden', 1, 720), default: 24}
    }],
    default: ['Standard', {
      ...common, ...discussion, ...hero, 'orb.art': illustration, ...state,
      'orb.widget': select('Integration', {...blank, helpdesk: 'Helpdesk Pro', downloads: 'Downloads Pro'}, '')
    }],
    empty: ['Empty state|Leere Ansicht', {...common, ...discussion, ...state}],
    docs: ['Documentation|Dokumentation', handbook],
    doc: ['Article|Artikel', handbook],
    chapter: ['Chapter|Kapitel', handbook],
    'api-collection': ['API', {...handbook, 'api.overview': toggle('Show endpoint overview|Endpunktübersicht anzeigen')}],
    'api-endpoint': ['Endpoint|Endpunkt', {...documentation, ...endpoint}],
    'modular/api-endpoint': ['API endpoint|API-Endpunkt', {...endpoint, anchor: anchor.anchor}],
    course: ['Course|Kurs', {...common, 'orb.description': area(summary),
      'course.progress': toggle('Save learning progress in this browser|Lernfortschritt in diesem Browser speichern')}],
    lesson: ['Lesson|Lektion', {...common, 'orb.description': area(summary),
      'lesson.group': text('Lesson group|Lektionsgruppe'),
      'lesson.minutes': number('Duration in minutes|Dauer in Minuten', 1, 1440),
      'lesson.video': text('Video from page media|Video aus Seitenmedien'),
      'lesson.captions': text('WebVTT captions|WebVTT-Untertitel')}],
    static: ['Static page|Statische Seite', sheet, raw],
    'static-print': ['Print|Druck', {...sheet, 'sheet.show_title': show}],
    'static-redirect': ['Redirect|Weiterleitung', {
      ...sheet,
      'sheet.target': text(href, '/docs'),
      'sheet.label': action.action,
      'sheet.automatic': toggle('Immediate redirect|Sofort weiterleiten', false)
    }, raw],
    blog: ['Blog', {
      ...common, ...discussion, ...hero, kicker,
      layout: select('View|Ansicht', {grid: 'Grid|Raster', rows: 'List|Liste'}, 'rows'),
      sidebar: toggle('Show blog sidebar|Blog-Seitenleiste anzeigen', false),
      neighbors: toggle('Link articles|Beiträge verlinken'),
      empty_label: text('Empty list|Leere Liste'),
      'content.items': {...text('Collection|Sammlung'), default: '@self.children'},
      'content.order.by': select('Order by|Sortierung', {date: 'Date|Datum', title, default: 'Standard'}, 'date'),
      'content.order.dir': order,
      'content.limit': {...number('Items per page|Einträge je Seite', 0, 500), default: 6},
      'content.pagination': toggle('Pagination|Seitennavigation')
    }],
    item: ['Post|Beitrag', {
      ...common, ...discussion, ...hero,
      author: text('Author|Autor'),
      subtitle: area('Subtitle|Untertitel'),
      teaser: area('Excerpt|Vorschau'),
      illustration, cover: text('Local cover|Lokales Titelbild'), cover_alt: media.alt, cover_caption: caption
    }],
    modular: ['Modular page|Modulare Seite', {
      ...common, ...hero, show_title: show,
      module_nav: toggle('Section links|Abschnittsnavigation', false),
      module_nav_position: select('Section link position|Position der Abschnittslinks', {
        inline: 'Above sections|Über den Abschnitten', header: 'Replace main menu|Hauptmenü ersetzen'
      }, 'inline'),
      'content.items': {...text('Collection|Sammlung'), default: '@self.modules'},
      'content.order.by': {...text('Order by|Sortierung'), default: 'default'},
      'content.order.dir': {...order, default: 'asc'},
      'content.order.custom': {type: 'array', value_only: true, label: translate('Module order|Modulreihenfolge')}
    }],
    'modular/hero': ['Panorama', {...anchor, ...hero}],
    'modular/features': ['Features|Merkmale', {
      ...standard, cols, features: list('Features|Merkmale', {icon, title: text(title), body: area(summary), ...action})
    }],
    'modular/gallery': ['Gallery|Galerie', {
      ...standard, cols, gallery_lightbox: toggle('Enable lightbox|Lightbox aktivieren'),
      gallery: list('Images|Bilder', {...media, caption, video: text('Video file or URL|Videodatei oder URL')})
    }],
    'modular/text': ['Text', {
      ...standard, ...media, side: select('Image position|Bildposition', {left: 'Left|Links', right: 'Right|Rechts'}, 'right'),
      ...action
    }],
    'modular/columns': ['Columns|Spalten', {
      ...standard, cols: {...cols, default: 2},
      columns: list('Columns|Spalten', {kicker, title: text(title), body: area('Text'), ...action})
    }],
    'modular/contact': ['Contact|Kontakt', {
      ...standard, links: list('Links', {icon, title: text(title), url: text(href)})
    }],
    'modular/notice': ['Notice|Hinweis', {
      ...standard, icon, tone: select('Tone|Farbe', {info: 'Notice|Hinweis', warning: 'Warning|Warnung', plain: 'Neutral'}, 'info'),
      ...action
    }]
  }
}

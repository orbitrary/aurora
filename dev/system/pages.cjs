'use strict'

// Each definition supplies the page title, the theme tab fields and, for raw
// HTML layouts only, a replacement for the editor's main content field.
module.exports = function pages(fields) {
  const {text, area, number, toggle, select, picker, list, links, blank, profiles, styles} = fields
  const title = 'ORB.UI.TITLE'
  const summary = 'ORB.UI.DESCRIPTION'
  const href = 'ORB.UI.DESTINATION'
  const kicker = text('ORB.UI.EYEBROW')
  const inherit = 'ORB.UI.INHERIT'
  const choice = label => select(label, {'': inherit, 1: 'ORB.UI.YES', 0: 'ORB.UI.NO'}, '')
  const profile = select('ORB.UI.TYPOGRAPHY', {'': inherit, ...profiles}, '')
  const appearance = {
    'orb.palette': picker('ORB.UI.PALETTE', 'palette', '', {'': inherit, default: 'ORB.UI.SITE_DEFAULT'}),
    'orb.inherit_palette': toggle('ORB.UI.APPLY_PIN_TO_DESCENDANTS'),
    'orb.footer': choice('ORB.UI.SHOW_FOOTER'),
    'orb.profile': profile
  }
  const common = {
    ...appearance,
    'orb.header': choice('ORB.UI.SHOW_HEADER'),
    'orb.navigation': choice('ORB.UI.SHOW_MAIN_MENU'),
    'orb.search': choice('ORB.UI.SHOW_SEARCH_CONTROL'),
    'orb.breadcrumbs': choice('ORB.UI.SHOW_BREADCRUMBS')
  }
  const discussion = {'orb.comments.enabled': choice('ORB.UI.SHOW_THEME_COMMENT_AREA')}
  const hero = {
    'hero.art': picker('ORB.UI.PANORAMA', 'hero', '', {
      '': 'ORB.UI.AUTOMATIC', '-off': 'ORB.UI.HIDE_HERO',
      '-text': 'ORB.UI.TEXT_ONLY', '-media': 'ORB.UI.PAGE_IMAGE'
    }),
    'hero.image': {
      type: 'filepicker', label: 'ORB.UI.IMAGE_FROM_PAGE_MEDIA', folder: 'self@',
      preview_images: true, accept: ['.jpg', '.jpeg', '.png', '.webp', '.avif', '.svg']
    },
    'hero.alt': text('ORB.UI.IMAGE_DESCRIPTION'),
    'hero.kicker': kicker,
    'hero.title': text('ORB.UI.HERO_TITLE'),
    'hero.body': area('ORB.UI.INTRODUCTION'),
    'hero.action': text('ORB.UI.BUTTON_LABEL'),
    'hero.url': text(href)
  }
  const illustration = picker('ORB.ART', 'illustration', '', blank)
  const icon = picker('ORB.UI.ICON', 'icon', '', blank)
  const action = {action: text('ORB.UI.LINK_LABEL'), url: text(href)}
  const state = {
    'orb.state': picker('ORB.UI.EMPTY_STATE', 'state', '', blank),
    'orb.style': select('ORB.UI.STYLE', {'': inherit, ...styles}, ''),
    'orb.state_title': text('ORB.UI.CUSTOM_TITLE'),
    'orb.state_body': area(summary),
    'orb.state_action': action.action,
    'orb.url': action.url
  }
  const documentation = {
    ...common, ...discussion,
    'orb.versions': links('ORB.UI.PROJECT_VERSIONS'),
    'orb.docs_root': text('ORB.UI.SECTION_ROUTE'),
    'orb.auto_versions': choice('ORB.UI.DISCOVER_VERSION_FOLDERS'),
    'orb.redirect_unversioned': choice('ORB.UI.REDIRECT_UNVERSIONED_PATHS'),
    'orb.toc': choice('ORB.UI.TABLE_OF_CONTENTS'),
    'orb.edit': text('ORB.UI.EDIT_LINK'),
    'orb.version': text('ORB.UI.VERSION')
  }
  if (fields.chapterEndLabel) documentation['orb.chapter_end'] = choice(fields.chapterEndLabel)
  const handbook = {...documentation, 'orb.description': area(summary)}
  const sheet = {
    ...appearance,
    'sheet.lang': text('ORB.UI.DOCUMENT_LANGUAGE', 'en'),
    'sheet.noindex': toggle('ORB.UI.EXCLUDE_FROM_SEARCH_ENGINES', false)
  }
  const raw = {
    type: 'textarea', rows: 18, label: 'ORB.UI.BODY_HTML',
    help: 'ORB.UI.ENTER_BODY_CONTENT_ONLY_DISABLE_MARKDOWN_PROCESSING_FOR_PLAIN_HTML'
  }
  const anchor = {
    anchor: text('ORB.UI.ANCHOR'),
    in_nav: toggle('ORB.UI.INCLUDE_IN_SECTION_LINKS')
  }
  const show = toggle('ORB.UI.SHOW_TITLE')
  const standard = {...anchor, show_title: show, kicker, 'orb.profile': profile}
  const cols = select('ORB.UI.COLUMNS', {2: 2, 3: 3, 4: 4}, 3)
  const media = {illustration, image: text('ORB.UI.LOCAL_IMAGE'), alt: text('ORB.UI.ALTERNATIVE_TEXT')}
  const caption = text('ORB.UI.CAPTION')
  const detail = {name: text('ORB.UI.NAME'), type: text('ORB.UI.TYPE')}
  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']
  const endpoint = {
    'api.method': select('HTTP', Object.fromEntries(methods.map(method => [method, method])), 'GET'),
    'api.path': text('ORB.UI.PATH'),
    'api.description': area(summary),
    'api.parameters': list('ORB.UI.PARAMETERS', {
      ...detail, required: toggle('ORB.UI.REQUIRED', false), description: area(summary)
    }),
    'api.response_codes': list('ORB.UI.RESPONSES', {
      code: text('ORB.UI.STATUS'), ...detail, description: area(summary)
    }),
    'api.request_example': area('ORB.UI.REQUEST_EXAMPLE'),
    'api.response_example': area('ORB.UI.RESPONSE_EXAMPLE')
  }
  const order = select('ORB.UI.DIRECTION', {asc: 'ORB.UI.ASCENDING', desc: 'ORB.UI.DESCENDING'}, 'desc')

  return {
    ...require('./projects.cjs')({...fields, common, discussion, hero}),
    ...require('./reference.cjs')({...fields, handbook}),
    status: ['ORB.UI.SERVICE_STATUS', {
      ...common, ...discussion, ...hero,
      'status.services': list('ORB.UI.SERVICES', {
        id: text('ORB.UI.SERVICE_ID'), title: text(title)
      }),
      'status.checked': text('ORB.UI.LAST_MANUAL_CHECK_IN_UTC', 'YYYY-MM-DD HH:MM'),
      'status.hours': {...number('ORB.UI.CHECK_VALID_FOR_HOURS', 1, 720), default: 24}
    }],
    default: ['ORB.UI.STANDARD', {
      ...common, ...discussion, ...hero, 'orb.art': illustration, ...state,
      'orb.widget': select('ORB.UI.INTEGRATION', {...blank, helpdesk: 'Helpdesk Pro', downloads: 'Downloads Pro'}, '')
    }],
    empty: ['ORB.UI.EMPTY_STATE', {...common, ...discussion, ...state}],
    docs: ['ORB.UI.DOCUMENTATION', handbook],
    doc: ['ORB.UI.ARTICLE', handbook],
    chapter: ['ORB.UI.CHAPTER', handbook],
    'api-collection': ['API', {...handbook, 'api.overview': toggle('ORB.UI.SHOW_ENDPOINT_OVERVIEW')}],
    'api-endpoint': ['ORB.UI.ENDPOINT', {...documentation, ...endpoint}],
    'modular/api-endpoint': ['ORB.UI.API_ENDPOINT', {...endpoint, anchor: anchor.anchor}],
    course: ['ORB.UI.COURSE', {...common, 'orb.description': area(summary),
      'course.progress': toggle('ORB.UI.SAVE_LEARNING_PROGRESS_IN_THIS_BROWSER')}],
    lesson: ['ORB.UI.LESSON', {...common, 'orb.description': area(summary),
      'lesson.group': text('ORB.UI.LESSON_GROUP'),
      'lesson.minutes': number('ORB.UI.DURATION_IN_MINUTES', 1, 1440),
      'lesson.video': text('ORB.UI.VIDEO_FROM_PAGE_MEDIA'),
      'lesson.captions': text('ORB.UI.WEBVTT_CAPTIONS')}],
    static: ['ORB.UI.STATIC_PAGE', sheet, raw],
    'static-print': ['ORB.UI.PRINT', {...sheet, 'sheet.show_title': show}],
    'static-redirect': ['ORB.UI.REDIRECT', {
      ...sheet,
      'sheet.target': text(href, '/docs'),
      'sheet.label': action.action,
      'sheet.automatic': toggle('ORB.UI.IMMEDIATE_REDIRECT', false)
    }, raw],
    blog: ['ORB.UI.BLOG', {
      ...common, ...discussion, ...hero, kicker,
      layout: select('ORB.UI.VIEW', {grid: 'ORB.UI.GRID', rows: 'ORB.UI.LIST'}, 'rows'),
      sidebar: toggle('ORB.UI.SHOW_BLOG_SIDEBAR', false),
      neighbors: toggle('ORB.UI.LINK_ARTICLES'),
      empty_label: text('ORB.UI.EMPTY_LIST'),
      'content.items': {...text('ORB.UI.COLLECTION'), default: '@self.children'},
      'content.order.by': select('ORB.UI.ORDER_BY', {date: 'ORB.UI.DATE', title, default: 'ORB.UI.STANDARD'}, 'date'),
      'content.order.dir': order,
      'content.limit': {...number('ORB.UI.ITEMS_PER_PAGE', 0, 500), default: 6},
      'content.pagination': toggle('ORB.UI.PAGINATION')
    }],
    item: ['ORB.UI.POST', {
      ...common, ...discussion, ...hero,
      author: text('ORB.UI.AUTHOR'),
      subtitle: area('ORB.UI.SUBTITLE'),
      teaser: area('ORB.UI.EXCERPT'),
      illustration, cover: text('ORB.UI.LOCAL_COVER'), cover_alt: media.alt, cover_caption: caption
    }],
    modular: ['ORB.UI.MODULAR_PAGE', {
      ...common, ...hero, show_title: show,
      module_nav: toggle('ORB.UI.SECTION_LINKS', false),
      module_nav_position: select('ORB.UI.SECTION_LINK_POSITION', {
        inline: 'ORB.UI.ABOVE_SECTIONS', header: 'ORB.UI.REPLACE_MAIN_MENU'
      }, 'inline'),
      'content.items': {...text('ORB.UI.COLLECTION'), default: '@self.modules'},
      'content.order.by': {...text('ORB.UI.ORDER_BY'), default: 'default'},
      'content.order.dir': {...order, default: 'asc'},
      'content.order.custom': {type: 'array', value_only: true, label: 'ORB.UI.MODULE_ORDER'}
    }],
    'modular/hero': ['ORB.UI.PANORAMA', {...anchor, ...hero}],
    'modular/features': ['ORB.UI.FEATURES', {
      ...standard, cols, features: list('ORB.UI.FEATURES', {icon, title: text(title), body: area(summary), ...action})
    }],
    'modular/gallery': ['ORB.UI.GALLERY', {
      ...standard, cols, gallery_lightbox: toggle('ORB.UI.ENABLE_LIGHTBOX'),
      gallery: list('ORB.UI.IMAGES', {...media, caption, video: text('ORB.UI.VIDEO_FILE_OR_URL')})
    }],
    'modular/text': ['ORB.UI.TEXT', {
      ...standard, ...media, side: select('ORB.UI.IMAGE_POSITION', {left: 'ORB.UI.LEFT', right: 'ORB.UI.RIGHT'}, 'right'),
      ...action
    }],
    'modular/columns': ['ORB.UI.COLUMNS', {
      ...standard, cols: {...cols, default: 2},
      columns: list('ORB.UI.COLUMNS', {kicker, title: text(title), body: area('ORB.UI.TEXT'), ...action})
    }],
    'modular/contact': ['ORB.UI.CONTACT', {
      ...standard, links: list('ORB.UI.LINKS', {icon, title: text(title), url: text(href)})
    }],
    'modular/notice': ['ORB.UI.NOTICE', {
      ...standard, icon, tone: select('ORB.UI.TONE', {info: 'ORB.UI.NOTICE', warning: 'ORB.UI.WARNING', plain: 'ORB.UI.NEUTRAL'}, 'info'),
      ...action
    }]
  }
}

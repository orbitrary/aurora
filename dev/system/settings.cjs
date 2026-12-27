'use strict'

const {text: families, emoji} = require('../dependencies/fonts.cjs')
const sorted = Object.entries(families).sort((a, b) => a[1].localeCompare(b[1], 'en'))

// Logo settings store stable IDs. Text roles store CSS family names, including site-defined names in YAML.
function fontFields({select, text}, role, label) {
  const logo = role === 'logo'
  const field = logo ? 'brand_font' : 'overrides.fonts.' + role
  const custom = logo ? 'brand_font_custom' : 'overrides.custom_fonts.' + role
  const options = {'': 'ORB.UI.THEME_DEFAULT'}
  if (logo) options.heading = 'ORB.UI.THEME_HEADING'
  for (const [id, family] of sorted) options[logo ? id : family] = family
  options[':custom'] = 'ORB.UI.CUSTOM'
  return {
    [field]: select(label, options),
    ['custom_font_' + role]: {
      type: 'conditional', condition: field + " == ':custom'",
      fields: {
        [custom]: {
          ...text('ORB.UI.CUSTOM_FONT_FAMILY'),
          help: 'ORB.UI.ENTER_ONE_FAMILY_NAME_WITHOUT_QUOTES_PROVIDE_THE_FONT_LOCALLY_OR_IN_ADDITIONAL_CSS'
        }
      }
    }
  }
}

function brandFiles(id) {
  const slots = {
    logo: 'ORB.UI.LOGO',
    wordmark: 'ORB.UI.WORDMARK',
    logo_dark: 'ORB.UI.LOGO_IN_DARK_MODE',
    wordmark_dark: 'ORB.UI.WORDMARK_IN_DARK_MODE',
    favicon: 'ORB.UI.FAVICON',
    apple_touch: 'ORB.UI.APPLE_TOUCH_ICON'
  }
  const formats = {favicon: ['.svg', '.png', '.ico'], apple_touch: ['.png']}
  const files = {}
  for (const [slot, caption] of Object.entries(slots)) {
    files['brand_files.' + slot] = {
      type: 'file', label: caption, destination: 'user://images/' + id + '/brand/' + slot,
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
  const {text, area, number, toggle, select, picker, list, links, blank, profiles, styles} = fields
  return {
    'ORB.UI.IDENTITY': {
      brand: text('ORB.UI.SITE_LABEL'),
      palette: picker('ORB.UI.PALETTE', 'palette'),
      mode: select('ORB.UI.COLOUR_MODE', {system: 'ORB.UI.SYSTEM', light: 'ORB.UI.LIGHT', dark: 'ORB.UI.DARK'}),
      allow_mode: toggle('ORB.UI.ALLOW_BRIGHTNESS_SWITCH'),
      profile: select('ORB.UI.TYPOGRAPHY', profiles),
      home_hero: picker('ORB.UI.HOME_PANORAMA', 'hero', undefined, blank),
      default_art: picker('ORB.UI.DEFAULT_PANORAMA', 'hero'),
      svg_motion: {
        ...toggle('ORB.UI.ENABLE_SVG_ANIMATIONS'),
        help: 'ORB.UI.LOOP_THEME_ARTWORK_AND_ALLOW_SUPPORTED_INLINE_SVG_ANIMATIONS_RESPECTS_REDUCED_MOTION'
      },
      empty_style: select('ORB.UI.EMPTY_STATES', styles),
      show_title: toggle('ORB.UI.SHOW_PAGE_TITLE'),
      sharing_metadata: toggle('ORB.UI.SOCIAL_PREVIEWS_AND_STRUCTURED_DATA')
    },
    'ORB.UI.LOGOS_AND_ICONS': {
      brand_text: {
        ...text('ORB.UI.LOGO_TEXT'),
        help: 'ORB.UI.APPEARS_TO_THE_RIGHT_OF_THE_LOGO_LEAVE_EMPTY_TO_USE_THE_SITE_LABEL'
      },
      ...fontFields(fields, 'logo', 'ORB.UI.LOGO_FONT'),
      brand_layout: select('ORB.UI.HEADER_BRANDING', {
        auto: 'ORB.UI.AUTOMATIC', logo: 'ORB.UI.LOGO', wordmark: 'ORB.UI.WORDMARK',
        both: 'ORB.UI.LOGO_AND_WORDMARK', label: 'ORB.UI.LOGO_AND_TEXT', text: 'ORB.UI.TEXT'
      }),
      brand_height: number('ORB.UI.IMAGE_HEIGHT_IN_PX', 16, 64),
      ...brandFiles(theme.id),
      brand_wordmark: toggle('ORB.UI.USE_BUILT_IN_WORDMARK_AS_FALLBACK')
    },
    'ORB.UI.NAVIGATION': {
      announcements: list('ORB.UI.ANNOUNCEMENTS', {
        enabled: toggle('ORB.UI.ENABLED', true),
        text: text('ORB.UI.MESSAGE'),
        tone: select('ORB.UI.TONE', {info: 'ORB.UI.NOTICE', warning: 'ORB.UI.WARNING', plain: 'ORB.UI.NEUTRAL'}, 'info'),
        route: text('ORB.UI.PAGE_ROUTE', '/docs'),
        descendants: toggle('ORB.UI.INCLUDE_DESCENDANTS', false),
        action: text('ORB.UI.LINK_LABEL'), url: text('ORB.UI.DESTINATION')
      }),
      menu_links: links('ORB.UI.EXTRA_MENU_LINKS'),
      secondary_links: links('ORB.UI.SECONDARY_NAVIGATION'),
      account_menu: toggle('ORB.UI.SHOW_ACCOUNT_MENU'),
      header_sticky: toggle('ORB.UI.STICKY_HEADER'),
      nav_depth: select('ORB.UI.DEPTH', {1: 1, 2: 2, 3: 3, 4: 4, 5: 5}),
      hover_menu: toggle('ORB.UI.EXPAND_ON_HOVER'),
      show_languages: toggle('ORB.UI.LANGUAGE_MENU'),
      search: select('ORB.UI.SEARCH', {
        auto: 'ORB.UI.AUTOMATIC', yeti: 'YetiSearch Pro', simplesearch: 'SimpleSearch',
        tntsearch: 'TNTSearch', local: 'ORB.UI.NAVIGATION', off: 'ORB.UI.OFF'
      }),
      breadcrumbs: toggle('ORB.UI.BREADCRUMBS')
    },
    'ORB.UI.FOOTER': {
      'footer.enabled': toggle('ORB.UI.ENABLE_FOOTER'),
      'footer.since': number('ORB.UI.FIRST_YEAR', 1, 9999),
      'footer.content': area('ORB.UI.CONTENT_WITH_TWIG_VARIABLES'),
      'footer.format': select('ORB.UI.FORMAT', {markdown: 'Markdown', html: 'HTML'}),
      'footer.route': text('ORB.UI.PAGE_ROUTE', '/footer'),
      'footer.partial': text('ORB.UI.TWIG_PARTIAL', 'partials/credits.html.twig'),
      footer_links: links('ORB.UI.LINKS'),
      social_links: list('ORB.UI.SOCIAL_PROFILES', {
        title: text('ORB.UI.TITLE'), url: text('URL'), icon: picker('ORB.UI.ICON', 'icon', '', blank)
      })
    },
    'ORB.UI.DOCUMENTATION': {
      docs_root: text('ORB.UI.ROOT_ROUTE'),
      docs_toc: toggle('ORB.UI.TABLE_OF_CONTENTS'),
      docs_toc_depth: select('ORB.UI.DEEPEST_HEADING', {2: 'H2', 3: 'H3', 4: 'H4', 5: 'H5', 6: 'H6'}),
      docs_toc_position: select('ORB.UI.CONTENTS_POSITION', {
        right: 'ORB.UI.RIGHT', left: 'ORB.UI.LEFT', above: 'ORB.UI.ABOVE_ARTICLE'
      }),
      docs_width: select('ORB.UI.ARTICLE_WIDTH', {
        compact: 'ORB.UI.COMPACT', standard: 'ORB.UI.STANDARD', wide: 'ORB.UI.WIDE'
      }),
      docs_auto_versions: toggle('ORB.UI.DISCOVER_VERSION_FOLDERS'),
      docs_redirect: toggle('ORB.UI.REDIRECT_UNVERSIONED_PATHS'),
      docs_scoped_search: toggle('ORB.UI.SEARCH_THE_CURRENT_MANUAL_AND_VERSION'),
      docs_htmx: toggle('ORB.UI.USE_HTMX_FOR_DOCUMENTATION_NAVIGATION'),
      docs_versions: links('ORB.UI.VERSIONS'),
      edit_url: text('ORB.UI.EDIT_BASE_URL'),
      copy_code: toggle('ORB.UI.COPY_CODE')
    },
    'ORB.UI.PLUGINS': {
      comments: select('ORB.UI.COMMENTS', {auto: 'ORB.UI.AUTOMATIC', manual: 'Comments Pro', free: 'Comments'}),
      'widgets.archives': toggle('ORB.UI.ARCHIVES'),
      'widgets.taxonomy': toggle('ORB.UI.TAGS'),
      'widgets.related': toggle('ORB.UI.RELATED_PAGES'),
      'widgets.readingtime': toggle('ORB.UI.READING_TIME'),
      'widgets.feeds': toggle('ORB.UI.RSS_DISCOVERY'),
      custom_css: text('ORB.UI.ADDITIONAL_CSS', 'user://assets/custom.css')
    },
    'ORB.UI.CUSTOMISATION': {
      'overrides.width': number('ORB.UI.CONTENT_WIDTH_IN_REM', 35, 112),
      'overrides.scale': number('ORB.UI.TYPE_SCALE_IN_PERCENT', 85, 140),
      'overrides.radius': number('ORB.UI.CORNER_RADIUS_IN_PX', 0, 48),
      ...fontFields(fields, 'sans', 'ORB.UI.BODY_TEXT'),
      ...fontFields(fields, 'heading', 'ORB.UI.HEADINGS'),
      ...fontFields(fields, 'heading-hero', 'ORB.UI.HERO_TITLES'),
      ...fontFields(fields, 'serif', 'ORB.UI.QUOTATIONS'),
      ...fontFields(fields, 'mono', 'ORB.UI.CODE_FONT'),
      emoji_font: {
        ...select('ORB.UI.EMOJI_FONT', emoji),
        help: 'ORB.UI.APPLIES_ACROSS_ALL_TEXT_STYLES_INCLUDING_INLINE_FONT_CHANGES'
      }
    },
    'ORB.UI.LIGHT': colors(text, 'light', roles.light),
    'ORB.UI.DARK': colors(text, 'dark', roles.dark)
  }
}

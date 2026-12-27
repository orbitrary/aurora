'use strict'

// Export field schemas only. Grav resolves configuration paths and language keys.
const fs = require('node:fs')
const path = require('node:path')
const output = require('../output.cjs')
const settings = require('./settings.cjs')
const pages = require('./pages.cjs')

const {root, theme} = require('./target.cjs')()
const write = (file, content) => output(file, content.trimEnd() + '\n', root)

const text = (label, placeholder = '') => ({type: 'text', label, placeholder})
const area = label => ({type: 'textarea', label, rows: 4})
const number = (label, min, max) => ({
  type: 'number', label, validate: {type: 'int', min, max, required: false}
})
const toggle = (label, enabled) => ({
  type: 'toggle', label, highlight: 1, default: enabled === undefined ? undefined : Number(enabled),
  options: {0: 'ORB.UI.NO', 1: 'ORB.UI.YES'}, validate: {type: 'bool'}
})
const list = (label, fields) => ({
  type: 'list', label,
  fields: Object.fromEntries(Object.entries(fields).map(([name, field]) => ['.' + name, field]))
})
const select = (label, options, initial) => ({
  type: 'select', label, default: initial,
  options: options && Object.fromEntries(Object.entries(options).map(([key, value]) => [key, String(value)]))
})

// Core merges @data-options with fixed choices before Admin translates the labels.
// Suffix syntax triggers a second API lookup that replaces the fixed choices.
const picker = (label, collection, initial, fixed) => ({
  ...select(label, fixed, initial),
  // The API keeps provider when serializing options. Only upgrade this theme's image selectors.
  ...(collection !== 'palette' ? {provider: 'orb_artwork.' + theme.id + '.' + collection} : {}),
  '@data-options': 'Grav\\Theme\\' + theme.name + '::' + collection + 'Options'
})

const fields = {
  text, area, number, toggle, list, select, picker, chapterEndLabel: theme.chapterEndLabel,
  links: label => list(label, {title: text('ORB.UI.TITLE'), url: text('URL')}),
  profiles: {standard: 'ORB.UI.STANDARD', compact: 'ORB.UI.COMPACT', reading: 'ORB.UI.READING'},
  styles: {illustration: 'ORB.ART', ...theme.styles},
  blank: {'': '–'}
}

function block(fields, prefix = '') {
  return Object.entries(fields).map(([name, field]) =>
    '            ' + prefix + name + ': ' + JSON.stringify(field)).join('\n')
}

function settingsForm() {
  const colors = JSON.parse(fs.readFileSync(path.join(root, 'dev/catalog/colors.json'), 'utf8'))
  const groups = settings(fields, theme, colors[theme.id])
  const lines = ['form:', '  validation: loose', '  fields:', '    tabs:', '      type: tabs', '      fields:']
  for (const [index, [title, group]] of Object.entries(groups).entries()) {
    // Resolve the named theme even when editing an inactive theme. List rows and pages have their own defaults.
    for (const [name, field] of Object.entries(group)) {
      if (['select', 'toggle', 'number'].includes(field.type)) field['config-default@'] = 'themes.' + theme.id + '.' + name
    }
    lines.push('        group' + index + ':', '          type: tab', '          title: ' + title,
      '          fields:', block(group))
  }
  return lines.join('\n')
}

function pageForm(file, title, page, content) {
  // Default follows Grav's parent chain. Specialised pages start from the site
  // and core fields to avoid inheriting unrelated dynamic options from default.
  const inheritance = file === 'default'
    ? ['extends@: parent@']
    : ['extends@:', '  type: default', '  context: blueprints://orb-base']
  const lines = [
    'title: ' + title, ...inheritance,
    'form:', '  fields:', '    tabs:', '      fields:'
  ]
  if (content) lines.push('        content:', '          fields:', block({content}))
  lines.push('        orb:', '          replace-fields@: true', '          type: tab',
    '          title: ' + theme.name, '          fields:', block(page, 'header.'))
  return lines.join('\n')
}

write('blueprints/settings.yaml', settingsForm())
const pageFields = {...fields, toggle: (label, enabled = true) => toggle(label, enabled)}
for (const [file, definition] of Object.entries(pages(pageFields))) {
  write('blueprints/pages/' + file + '.yaml', pageForm(file, ...definition))
}

'use strict'

const fs = require('node:fs')
const path = require('node:path')

const parent = path.resolve(__dirname, '../..')

// Only an explicit child build reads a sibling. A child owns its schema extensions and build order.
module.exports = function target(child = process.argv.includes('--child')) {
  const flags = process.argv.slice(2)
  if (flags.some(flag => !['--child', '--check'].includes(flag))) {
    throw Error('Expected only --child or --check')
  }
  // The workspace integration checks run from Aurora. Other children run from their own checkout.
  const cwd = process.cwd()
  const sibling = path.dirname(cwd) === path.dirname(parent) && cwd !== parent
  const root = child ? (sibling ? cwd : path.resolve(parent, '../comet')) : parent
  const profile = path.join(root, 'dev/aurora.json')
  if (!fs.existsSync(profile)) throw Error('Missing build profile: ' + profile)
  const theme = JSON.parse(fs.readFileSync(profile, 'utf8'))
  if ((child && theme.id !== path.basename(root)) || !/^[a-z][a-z0-9]*$/.test(theme.id) ||
      !/^[A-Z][A-Za-z0-9]*$/.test(theme.name) || !fs.existsSync(path.join(root, theme.id + '.yaml')) ||
      ![...theme.collections, ...theme.builders].every(name => /^[a-z][a-z0-9-]*$/.test(name))) {
    throw Error('Invalid build profile: ' + profile)
  }
  return {child, parent, root, theme}
}

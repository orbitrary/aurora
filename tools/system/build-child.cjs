'use strict'

const path = require('node:path')
const {execFileSync} = require('node:child_process')
const {parent, root} = require('./target.cjs')(true)
const manifest = require.resolve('@tailwindcss/cli/package.json')
const cli = path.resolve(path.dirname(manifest), require(manifest).bin.tailwindcss)

// The CSS entry belongs to the child, but only the parent installs Tailwind.
// Keep resolution local to this process and use the parent's source scanner.
require('./child.cjs')
const modules = [path.join(parent, 'node_modules'), process.env.NODE_PATH].filter(Boolean)
execFileSync(process.execPath, [
  cli, '-i', path.join(root, 'css/site.css'), '-o', path.join(root, 'build/css/site.css'), '--minify'
], {cwd: parent, stdio: 'inherit', env: {...process.env, NODE_PATH: modules.join(path.delimiter)}})

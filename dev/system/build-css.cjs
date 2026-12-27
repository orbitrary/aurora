'use strict'

const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const {child, parent, root} = require('./target.cjs')()
const manifest = require.resolve('@tailwindcss/cli/package.json')
const cli = path.resolve(path.dirname(manifest), require(manifest).bin.tailwindcss)

// Keep Tailwind's automatic discovery rooted in the same checkout for both themes.
if (child) require('./child.cjs')
const modules = [path.join(parent, 'node_modules'), process.env.NODE_PATH].filter(Boolean)
const sheet = path.join(root, 'build/css/site.css')
const check = process.argv.includes('--check')
const temp = check && fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-css-'))
const output = temp ? path.join(temp, 'site.css') : sheet
try {
  execFileSync(process.execPath, [
    cli, '-i', path.join(root, 'css/site.css'), '-o', output, '--minify'
  ], {cwd: parent, stdio: 'inherit', env: {...process.env, NODE_PATH: modules.join(path.delimiter)}})
  if (check && (!fs.existsSync(sheet) || !fs.readFileSync(sheet).equals(fs.readFileSync(output)))) {
    console.error('Outdated ' + sheet + '. Run npm run ' + (child ? 'build:child' : 'build') + ' in Aurora.')
    process.exitCode = 1
  }
} finally {
  if (temp) fs.rmSync(temp, {recursive: true, force: true})
}

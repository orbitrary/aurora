'use strict'

const path = require('node:path')
const {execFileSync} = require('node:child_process')

const {child, root, parent, theme} = require('./target.cjs')()

// Every step must honour a read-only check, including the CSS entry point.
function run(script, ...args) {
  if (process.argv.includes('--check')) args.push('--check')
  execFileSync(process.execPath, [path.resolve(parent, script), ...args], {cwd: root, stdio: 'inherit'})
}

for (const group of theme.builders) run(path.join(root, 'tools', group, 'build.cjs'))

const target = child ? ['--child'] : []
run('tools/system/artwork.cjs', ...target)
if (child) run('tools/system/child.cjs')
run('tools/system/blueprints.cjs', ...target)

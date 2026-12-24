'use strict'

// Rebuild in isolation to exercise the real writers without touching a checkout.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const child = process.argv.includes('--child')
const theme = child ? 'comet' : 'aurora'
const parent = path.resolve(__dirname, '../..')
const sources = {aurora: parent, comet: path.resolve(parent, '../comet')}
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'aurora-exports-'))
const cwd = path.join(scratch, theme)

function copy(project, file, target = file) {
  const source = path.join(sources[project], file)
  const destination = path.join(scratch, project, target)
  fs.cpSync(source, destination, {recursive: true, dereference: true})
}

function compare(file, original = file) {
  const before = fs.readFileSync(path.join(sources[theme], original))
  const after = fs.readFileSync(path.join(cwd, file))
  assert(before.equals(after), 'Unexpected change to ' + file)
}

function checkMissing(group, expected) {
  const build = 'tools/' + group + '/build.cjs'
  assert.throws(() => execFileSync(process.execPath, [build, '--check'], {cwd, stdio: 'pipe'}),
    /Missing or outdated file/)
  assert(!fs.existsSync(path.join(cwd, expected)), 'Check wrote ' + expected)
}

try {
  for (const project of child ? ['aurora', 'comet'] : ['aurora']) {
    for (const file of ['tools', 'css', 'catalog', project + '.yaml']) copy(project, file)
  }
  // Rebuild without any release metadata or manually maintained frontend dictionary.
  fs.mkdirSync(path.join(cwd, 'docs'))
  const hero = child ? 'project/asterism' : 'veil/lagoon'
  const image = child ? 'project/asterism' : 'flight/shuttlecraft'
  const probe = {
    'assets/hero/project/probe-light.svg': 'assets/hero/' + hero + '-light.svg',
    'assets/hero/project/probe-dark.svg': 'assets/hero/' + hero + '-dark.svg',
    'assets/illustrations/project/probe.svg': 'assets/illustrations/' + image + '.svg'
  }
  for (const [file, source] of Object.entries(probe)) copy(theme, source, file)
  checkMissing('states', child ? 'assets/illustrations/comet-states' : 'assets/illustrations/states')
  if (child) checkMissing('poses', 'assets/comet/poses')

  const build = path.join(scratch, 'aurora/tools/system/generate.cjs')
  const command = [build, ...(child ? ['--child'] : [])]
  execFileSync(process.execPath, command, {cwd})
  // Unchanged exports must not trigger a file watcher on the next build.
  const outputs = ['catalog/illustrations.json', 'catalog/hero.json', 'forms/settings.yaml',
    child ? 'css/site.css' : 'assets/icons/home.svg']
  for (const file of outputs) fs.utimesSync(path.join(cwd, file), 1, 1)
  execFileSync(process.execPath, command, {cwd})
  for (const file of outputs) {
    assert.equal(fs.statSync(path.join(cwd, file)).mtimeMs, 1000, 'Rewrote unchanged ' + file)
  }
  for (const [file, source] of Object.entries(probe)) compare(file, source)
  for (const file of fs.readdirSync(path.join(cwd, 'catalog'))) compare('catalog/' + file)
  // A catalogue can still match when a brush changes the actual drawing.
  for (const set of ['hero', 'illustrations']) {
    const records = JSON.parse(fs.readFileSync(path.join(cwd, 'catalog', set + '.json'), 'utf8'))
    for (const record of records) {
      compare(record.path)
      if (set === 'hero') compare(record.dark)
    }
  }
  for (const file of ['artwork/en.yaml', 'artwork/de.yaml', 'forms/settings.yaml']) compare(file)
  for (const file of ['blueprints.yaml', 'package.json', 'package-lock.json', 'languages.yaml']) {
    assert(!fs.existsSync(path.join(cwd, file)), 'Generator created ' + file)
  }
  if (child) assert(!fs.existsSync(path.join(cwd, 'editor.yaml')), 'Comet must inherit the Aurora interface')
  else compare('editor.yaml')
  const css = child ? 'css/site.css' : 'css/parts/tokens.css'
  compare(css)
  execFileSync(process.execPath, [...command, '--check'], {cwd})
  fs.writeFileSync(path.join(cwd, css), '/* stale */')
  assert.throws(() => execFileSync(process.execPath, [...command, '--check'], {cwd, stdio: 'pipe'}),
    /Missing or outdated file/)
  assert.equal(fs.readFileSync(path.join(cwd, css), 'utf8'), '/* stale */')
  for (const file of fs.readdirSync(path.join(cwd, 'blueprints'), {recursive: true})) {
    if (file.endsWith('.yaml')) compare('blueprints/' + file)
  }
  // The settings generator must leave the manifest alone even when replacing a stale form.
  copy(theme, 'blueprints.yaml')
  fs.writeFileSync(path.join(cwd, 'forms/settings.yaml'), 'form: {}\n')
  const generator = path.join(scratch, 'aurora/tools/system/blueprints.cjs')
  const args = [generator, ...(child ? ['--child'] : [])]
  assert.throws(() => execFileSync(process.execPath, [...args, '--check'], {cwd, stdio: 'pipe'}),
    /Missing or outdated file/)
  compare('blueprints.yaml')
  assert.equal(fs.readFileSync(path.join(cwd, 'forms/settings.yaml'), 'utf8'), 'form: {}\n')
  execFileSync(process.execPath, args, {cwd})
  compare('forms/settings.yaml')
  compare('blueprints.yaml')
  if (child) {
    compare('docs/IDENTITIES.md')
    fs.renameSync(path.join(scratch, 'aurora'), path.join(scratch, 'detached'))
    execFileSync(process.execPath, ['tools/states/build.cjs', '--check'], {cwd})
  }
  console.log(theme + ' exports reproduced and manual drawings preserved')
} finally {
  fs.rmSync(scratch, {recursive: true, force: true})
}

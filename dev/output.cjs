'use strict'

const fs = require('node:fs')
const path = require('node:path')
const parent = path.resolve(__dirname, '..')
const check = process.argv.includes('--check')

// Compare the final bytes before creating directories or changing timestamps.
// Some catalogues also use the returned relative path as part of the record.
module.exports = function output(file, content, root = parent) {
  const target = path.join(root, file)
  if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === content) return file
  if (check) throw Error('Missing or outdated file: ' + target)
  fs.mkdirSync(path.dirname(target), {recursive: true})
  fs.writeFileSync(target, content)
  return file
}

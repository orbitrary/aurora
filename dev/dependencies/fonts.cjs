'use strict'

const text = require('../../assets/fonts/families.json')
const {faces: emojiFaces, range: emojiRange} = require('../catalog/emoji.json')
const emoji = Object.fromEntries(Object.entries(emojiFaces).map(([id, face]) => [id, face.family]))
const standalone = Object.values(emojiFaces).filter(face => face.sha256).map(face => ({
  ...face, folder: face.family.replaceAll(' ', '')
}))

// The Noto subsets share a stylesheet.
const packages = {}
const bundled = Object.values(emojiFaces).filter(face => !face.sha256).map(face => face.family)
for (const family of [...Object.values(text), ...bundled]) {
  const folder = family.startsWith('Noto ') ? 'Noto' : family.replaceAll(' ', '')
  packages[folder] ??= []
  packages[folder].push(family.toLowerCase().replaceAll(' ', '-'))
}

module.exports = {text, emoji, emojiFaces, standalone, packages, emojiRange}

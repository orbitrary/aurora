'use strict'

const text = require('../../catalog/fonts.json')
// Fontsource files are pinned in the lockfile. Pin standalone WOFF2 releases here.
const emojiFaces = {
  color: {family: 'Noto Color Emoji', formats: ['COLRv1', 'SVG']},
  noto: {family: 'Noto Emoji'},
  sav: {
    family: 'SavEmojis Color', formats: ['COLRv1', 'SVG', 'COLRv0'],
    sha256: 'd2487bb128878e38b2b5f2faf2d99b338ba6ef42ec0303deb446bcb941481f8c'
  },
  mona: {
    family: 'Mona12 Color Emoji', formats: ['COLRv0'],
    sha256: '4b359b78111b5aaf088c90fa0e249fe7e44eea5d4c2a65f94422b0207b012f02'
  }
}
const emoji = Object.fromEntries(Object.entries(emojiFaces).map(([id, face]) => [id, face.family]))
const standalone = Object.values(emojiFaces).filter(face => face.sha256).map(face => ({
  ...face, folder: face.family.replaceAll(' ', '')
}))

// The Noto subsets share a stylesheet.
const packages = {}
for (const family of [...Object.values(text), emoji.noto, emoji.color]) {
  const folder = family.startsWith('Noto ') ? 'Noto' : family.replaceAll(' ', '')
  packages[folder] ??= []
  packages[folder].push(family.toLowerCase().replaceAll(' ', '-'))
}

// Preserve keycap and ZWJ sequences while keeping non-emoji text out of the full colour fonts.
const emojiRange = 'U+23,U+2A,U+30-39,U+A9,U+AE,U+200D,U+203C,U+2049,U+20E3,U+2122,U+2139,U+2194-2199,'
  + 'U+21A9-21AA,U+2300-23FF,U+24C2,U+25AA-27BF,U+2934-2935,U+2B00-2BFF,U+3030,U+303D,U+3297,U+3299,'
  + 'U+FE0F,U+1F000-1FAFF,U+E0020-E007F'

module.exports = {text, emoji, emojiFaces, standalone, packages, emojiRange}

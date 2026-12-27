'use strict'

// Exercise the browser-facing URLs. Grav may fingerprint and bundle these assets.
const assert = require('node:assert/strict')
const resources = new Map()

function attribute(tag, name) {
  return tag.match(new RegExp('\\s' + name + '=["\']([^"\']+)["\']', 'i'))?.[1]
}

async function download(url) {
  const response = await fetch(url, {redirect:'error'})
  assert(response.ok, 'HTTP ' + response.status + ' ' + url)
  return response.text()
}

async function checkAssets(html, address, course) {
  const origin = new URL(address).origin
  const files = []
  for (const [tag] of html.matchAll(/<(?:link|script)\b[^>]*>/gi)) {
    const script = /^<script/i.test(tag)
    if (!script && attribute(tag, 'rel') !== 'stylesheet') continue
    const path = attribute(tag, script ? 'src' : 'href')
    if (!path) continue
    const url = new URL(path.replaceAll('&amp;', '&'), address)
    if (url.origin !== origin || !/\/(?:assets|user\/themes)\//.test(url.pathname)) continue
    if (!resources.has(url.href)) resources.set(url.href, download(url.href))
    files.push({script, tag, body:await resources.get(url.href)})
  }
  assert(files.some(file => !file.script && file.body.includes('--orb-primary:')), 'Missing theme CSS on ' + address)
  for (const marker of ['alpine:init', 'Alpine Expression Error', ...(course ? ['aurora.course:'] : [])]) {
    const asset = files.find(file => file.script && file.body.includes(marker))
    assert(asset, 'Missing ' + marker + ' on ' + address)
    assert(/\sdefer(?:\s|=|>)/i.test(asset.tag), 'Expected deferred script for ' + marker + ' on ' + address)
  }
}

module.exports = checkAssets

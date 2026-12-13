import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { categories } from '../src/categories.js'

const read = path => readFileSync('dist' + path + '/index.html', 'utf8')
const home = read('')
for (const { href } of categories) assert.ok(home.includes('href="' + href + '"'))
const menu = read('/menu')
for (const slug of ['cafeteria', 'hamburgueseria']) {
  assert.ok(menu.includes('href="/menu/' + slug + '/"'))
  const page = read('/menu/' + slug)
  assert.match(page, /<img /)
  for (const [url] of page.matchAll(/\/(?:menu\/)?(?:images|_astro)\/[\w./-]+/g)) {
    assert.ok(url.startsWith('/menu/') && existsSync('dist' + url), url)
  }
}
console.log('Catálogo, enlaces y recursos de menús verificados.')

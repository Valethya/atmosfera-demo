import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { categories } from '../src/categories.js'

const read = path => readFileSync('dist' + path + '/index.html', 'utf8')
const home = read('')
for (const { href } of categories) assert.ok(home.includes('href="' + href + '"'))
const menu = read('/menú')
for (const slug of ['bruma-cafe', 'fuego-y-mesa']) {
  assert.ok(menu.includes('href="/menú/' + slug + '/"'))
  const page = read('/menú/' + slug)
  assert.match(page, /<img /)
  assert.match(page, /<a href="\/menú\/"[^>]*>← Ver otras demostraciones<\/a>/)
  for (const [url] of page.matchAll(/\/(?:menu\/)?(?:images|_astro)\/[\w./-]+/g)) {
    assert.ok(url.startsWith('/menu/') && existsSync('dist' + url), url)
  }
}
console.log('Catálogo, enlaces y recursos de menús verificados.')

assert.match(menu, /Fuego &amp; Mesa/)
assert.match(read('/menú/fuego-y-mesa'), /<title>Fuego &amp; Mesa/)
assert.match(read('/menú/fuego-y-mesa'), /href="\/menú\/"/)
assert.match(read('/menú/bruma-cafe'), /<title>Bruma/i)

const index = read('/menus')
assert.equal(index, menu)
assert.match(index, /href="\/">Todas las demostraciones/)
assert.match(index, /DEMOS \/ MENÚS DIGITALES/)
assert.match(index, /Bruma Café/)
assert.match(index, /Restaurante · Expresivo/)
assert.equal(index.match(/class="card"/g)?.length, 2)
assert.equal(index.match(/<header.*?<\/header>/s)?.[0], home.match(/<header.*?<\/header>/s)?.[0])

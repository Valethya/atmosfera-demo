import { menus } from '../src/categories.js'
import { rmSync, cpSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'

// Compilar el proyecto fijado en Git sin escribir en el submódulo.
const root = '.menu-build'
rmSync(root, { recursive:true, force:true })
for (const file of ['src','public','astro.config.mjs','package.json']) {
  cpSync('menus/' + file, root + '/' + file, { recursive: true, force: true })
}
execFileSync('astro', ['build'], { cwd: root, stdio: 'inherit' })
const output = root + '/dist'

for (const folder of ['images', '_astro']) {
  cpSync(output + '/' + folder, 'dist/menu/' + folder, {recursive:true})
}
for (const { slug } of menus) {
  let html = readFileSync(output + '/' + slug + '/index.html','utf8')
    .replaceAll('href="/"', 'href="/menú/"')
    .replaceAll('/images/', '/menu/images/').replaceAll('/_astro/', '/menu/_astro/')
  if (slug === 'bruma-cafe') {
    const backLink = '<a href="/menú/" style="display:grid;place-items:center;min-height:44px;color:#243629;font-size:.875rem;font-weight:700;text-decoration:underline;text-underline-offset:3px">← Ver otras demostraciones</a>'
    html = html.replace(/<p class="disclaimer"[^>]*>.*?<\/p>/s, '$&' + backLink)
  }
  const target = 'dist/menú/' + slug
  mkdirSync(target, {recursive:true})
  writeFileSync(target + '/index.html', html)
}

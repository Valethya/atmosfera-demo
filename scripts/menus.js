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
const routes = { 'bruma-cafe': 'bruma-cafe', 'fuego-y-mesa': 'fuego-y-brasas' }
for (const folder of ['images', '_astro']) {
  cpSync(output + '/' + folder, 'dist/menu/' + folder, {recursive:true})
}
for (const slug of ['', ...Object.keys(routes)]) {
  let html = readFileSync(output + '/' + slug + '/index.html','utf8')
  for (const [original, path] of Object.entries(routes)) {
    html = html.replaceAll('href="/' + original + '/"', 'href="/menú/' + path + '/"')
  }
  html = html.replaceAll('Fuego &amp; Mesa', 'Fuego y Brasas')
    .replaceAll('href="/"', 'href="/menú/"')
    .replaceAll('/images/', '/menu/images/').replaceAll('/_astro/', '/menu/_astro/')
  const target = 'dist/menú/' + (routes[slug] || '')
  mkdirSync(target, {recursive:true})
  writeFileSync(target + '/index.html', html)
}

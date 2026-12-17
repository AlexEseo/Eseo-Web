// Ready-made HTML: runs right after "vite build" (see "build" in package.json).
// It opens home, About, Privacy and Legal without a browser, takes the finished page as text and puts it
// into the page's HTML file in dist/. A visitor then sees the text at once, before the code has downloaded;
// search engines and link previews get the real content too.
// The 404 page and /styleguide are left as they were (drawn by the code in the browser).
// To add a page here: add it to "pages" below and to "views" in src/prerender.jsx.
import { build } from 'vite'
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..')
const dist = join(root, 'dist')
const temp = join(root, 'node_modules', '.prerender')

const pages = [
  { file: 'index.html', name: 'home', path: '/' },
  { file: 'about/index.html', name: 'about', path: '/about' },
  { file: 'privacy/index.html', name: 'privacy', path: '/privacy' },
  { file: 'legal/index.html', name: 'legal', path: '/legal' },
]

// 1. Build a copy of the site's code that can run here, without a browser.
await build({
  root,
  logLevel: 'warn',
  build: { ssr: true, outDir: temp, emptyOutDir: true, copyPublicDir: false, rollupOptions: { input: join(root, 'src', 'prerender.jsx') } },
})
const { render } = await import(pathToFileURL(join(temp, 'prerender.js')).href)

// 2. Put every page's finished content into the empty <div id="root"> of its HTML file.
const empty = /<div id="root"([^>]*)><\/div>/
for (const page of pages) {
  const file = join(dist, page.file)
  const html = readFileSync(file, 'utf8')
  if (!empty.test(html)) throw new Error(`prerender: no empty <div id="root"> in dist/${page.file}`)
  const content = render(page.name, page.path)
  if (!content) throw new Error(`prerender: the page "${page.name}" came out empty`)
  writeFileSync(file, html.replace(empty, (_, attrs) => `<div id="root"${attrs} data-ready="${page.name}">${content}</div>`))
  console.log(`ready-made HTML: dist/${page.file} (${Math.round(content.length / 1024)} kB)`)
}

rmSync(temp, { recursive: true, force: true })

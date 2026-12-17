// Pages and ready-made HTML: runs right after "vite build" (see "build" in package.json).
// 1. Makes one HTML file per page from the list in src/lib/pages.js (copies of page.html with the page's title),
//    so every address works on static hosting: /about → dist/about/index.html, /insights/my-post → dist/insights/my-post/index.html.
//    Each file also names its page's code (and content) files, so they download together with the main file.
// 2. Opens every page without a browser, takes the finished page as text and puts it into the HTML file.
//    A visitor then sees the text at once, before the code has downloaded; search engines and link previews get
//    the real content too. Pages marked ready: false (404, /styleguide) are drawn by the code in the browser.
import { build } from 'vite'
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = join(import.meta.dirname, '..')
const dist = join(root, 'dist')
const temp = join(root, 'node_modules', '.prerender')

// 1. Build a copy of the site's code that can run here, without a browser.
await build({
  root,
  logLevel: 'warn',
  build: { ssr: true, outDir: temp, emptyOutDir: true, copyPublicDir: false, rollupOptions: { input: join(root, 'src', 'prerender.jsx') } },
})
const { allPages, render } = await import(pathToFileURL(join(temp, 'prerender.js')).href)

// Which built file belongs to which source file (written by Vite, see vite.config.js).
const manifest = JSON.parse(readFileSync(join(dist, '.vite', 'manifest.json'), 'utf8'))
const template = readFileSync(join(dist, 'page.html'), 'utf8')

// <link> lines that start downloading a page's code and content files early.
function preloads(sources, html) {
  const files = new Set()
  const styles = new Set()
  const add = (key) => {
    const chunk = manifest[key]
    if (!chunk || files.has(chunk.file)) return
    files.add(chunk.file)
    chunk.css?.forEach((file) => styles.add(file))
    chunk.imports?.forEach(add)
  }
  sources.filter(Boolean).forEach(add)
  const fresh = (file) => !html.includes(`/${file}"`)
  return [
    ...[...styles].filter(fresh).map((file) => `    <link rel="stylesheet" crossorigin href="/${file}">`),
    ...[...files].filter(fresh).map((file) => `    <link rel="modulepreload" crossorigin href="/${file}">`),
  ].join('\n')
}

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const empty = /<div id="root"><\/div>/

// 2. One HTML file per page, with the finished content inside <div id="root">.
for (const page of allPages()) {
  const file = page.file ?? `${page.path.slice(1)}/index.html`
  let html
  if (file === 'index.html') {
    html = readFileSync(join(dist, file), 'utf8') // home: built from index.html itself
  } else {
    html = template.replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    html = html.replace('</head>', `${preloads([page.source, page.dataFile], html)}\n  </head>`)
  }
  if (!empty.test(html)) throw new Error(`prerender: no empty <div id="root"> in dist/${file}`)
  let size = ''
  if (page.ready) {
    const content = await render(page)
    if (!content) throw new Error(`prerender: the page "${page.path}" came out empty`)
    html = html.replace(empty, () => `<div id="root" data-ready="${page.name}">${content}</div>`)
    size = ` (${Math.round(content.length / 1024)} kB ready-made)`
  }
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), html)
  console.log(`page: dist/${file}${size}`)
}

// The template and the manifest are not needed on the site.
rmSync(join(dist, 'page.html'))
rmSync(join(dist, '.vite'), { recursive: true, force: true })
rmSync(temp, { recursive: true, force: true })

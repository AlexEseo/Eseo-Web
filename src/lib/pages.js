// Pages of the site: ONE list for everything that needs to know which pages exist.
//   1. main.jsx shows the page that matches the address;
//   2. the menu in the header and footer, and links on cards, show a link only when its page exists
//      (so nobody can land on a page that is not built yet);
//   3. when the site is published, scripts/prerender.mjs makes one HTML file per page from this list
//      (with the page title), and puts the finished page text into it (see "ready" below).
//
// Two kinds of pages:
//   - single pages: the list "single" below (address, name, title, source file);
//   - collections: many pages from one template, e.g. /case-studies/<slug>. A page exists as soon as its
//     content file exists (src/content/case-studies/<slug>.json) — nothing else to switch on.
//
// To add a single page: add a line to "single", add its file to "files" in main.jsx and to "views" in src/prerender.jsx.
import site from '@/content/site.json'

// One line per page.
//   path:   the address
//   name:   the page name (main.jsx and prerender.jsx find the page code by it)
//   title:  text in the browser tab
//   source: the page's code file (the published HTML asks for it early, so it downloads sooner)
//   ready:  false — no ready-made text in the HTML, the page is drawn in the browser (styleguide, 404)
//   file:   where the HTML file goes, when it is not "<path>/index.html"
const single = [
  { path: '/', name: 'home', title: site.meta.title, source: 'src/App.jsx', file: 'index.html' },
  { path: '/about', name: 'about', title: site.about.metaTitle, source: 'src/pages/About.jsx' },
  { path: '/contact', name: 'contact', title: site.contact.metaTitle, source: 'src/pages/Contact.jsx' },
  { path: '/insights', name: 'blog', title: site.blog.metaTitle, source: 'src/pages/Blog.jsx' },
  { path: '/success', name: 'success', title: site.success.metaTitle, source: 'src/pages/Success.jsx' },
  { path: '/privacy', name: 'privacy', title: site.privacy.metaTitle, source: 'src/pages/DocumentPage.jsx' },
  { path: '/legal', name: 'legal', title: site.legal.metaTitle, source: 'src/pages/DocumentPage.jsx' },
  { path: '/styleguide', name: 'styleguide', title: 'Styleguide — ESEO Marketing', source: 'src/pages/Styleguide.jsx', ready: false },
  { path: '/404', name: 'notFound', title: site.notFound.metaTitle, source: 'src/pages/NotFound.jsx', ready: false, file: '404.html' },
]

// Collections: the content files are found automatically. "loaders" downloads one page's content only when it is opened.
//   base:    the address part before the slug
//   name / source: as in "single"
//   loaders: the content files (found automatically)
//   title:   text in the browser tab for a slug
const caseTitle = (slug) => {
  const item = site.caseResults.items.find((c) => c.slug === slug)
  return item ? `${item.title} — ESEO Marketing` : 'Case study — ESEO Marketing'
}
const articleTitle = (slug) => {
  const post = site.insights.posts.find((p) => p.slug === slug)
  return post ? `${post.title} — ESEO Marketing` : site.blog.metaTitle
}
const collections = [
  {
    base: '/insights',
    name: 'article',
    source: 'src/pages/Article.jsx',
    loaders: import.meta.glob('../content/articles/*.json', { import: 'default' }),
    title: articleTitle,
  },
  {
    base: '/case-studies',
    name: 'caseStudy',
    source: 'src/pages/CaseStudy.jsx',
    loaders: import.meta.glob('../content/case-studies/*.json', { import: 'default' }),
    title: caseTitle,
  },
]

const slugOf = (key) => key.split('/').pop().replace(/\.json$/, '')

// Every page as { path, name, title, source, ready, file, slug?, dataFile?, load? }.
function allPages() {
  const list = single.map((page) => ({ ready: true, ...page }))
  for (const c of collections) {
    for (const [key, load] of Object.entries(c.loaders)) {
      const slug = slugOf(key)
      list.push({ path: `${c.base}/${slug}`, name: c.name, title: c.title(slug), source: c.source, ready: true, slug, load, dataFile: key.replace(/^\.\.\//, 'src/') })
    }
  }
  return list
}

// The page at an address, or undefined. "/about/", "/about/index.html" and "/about" are the same page.
const clean = (path) => path.replace(/\/(index\.html)?$/, '') || '/'
const findPage = (path) => allPages().find((page) => page.path === clean(path))

// Does a page exist at this address? Addresses with "#" (a block on a page) count when the page exists.
const pageExists = (href) => Boolean(href) && Boolean(findPage(href.split('#')[0] || '/'))

// The address of the open page. When ready-made HTML is built at publish time there is no browser, so it is given by hand (setPath).
let givenPath = null
const setPath = (path) => {
  givenPath = path
}
const currentPath = () => givenPath ?? clean(window.location.pathname)

// Menu links (site.json → nav) whose pages already exist.
const liveNav = (nav) => nav.filter((link) => pageExists(link.href))

export { allPages, findPage, pageExists, currentPath, setPath, liveNav }

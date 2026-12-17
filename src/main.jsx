// Entry point: loads styles and shows the page that matches the address.
// The list of pages lives in src/lib/pages.js (the menu and the published HTML files use the same list);
// an unknown address shows the 404 page.
// Every page has its own HTML file, made from that list when the site is published (scripts/prerender.mjs),
// so the pages work on any static hosting without extra settings.
// Speed: every page lives in its own file and a visitor downloads only the page they opened.
// The HTML file of a page also names that page's file, so it downloads at the same time as this one instead of after it.
// Speed: pages come as ready-made HTML, so the text is visible before this code arrives.
// Then the code picks that HTML up as it is ("hydrate") instead of drawing the page again.
import { startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/globals.css'
import { Root } from './Root.jsx'
import { findPage, currentPath } from './lib/pages'
import { setStartsFromReadyHtml } from './lib/ready-html'

const files = {
  home: () => import('./App.jsx'),
  about: () => import('./pages/About.jsx'),
  contact: () => import('./pages/Contact.jsx'),
  success: () => import('./pages/Success.jsx'),
  blog: () => import('./pages/Blog.jsx'),
  article: () => import('./pages/Article.jsx'),
  caseStudy: () => import('./pages/CaseStudy.jsx'),
  privacy: () => import('./pages/DocumentPage.jsx'),
  legal: () => import('./pages/DocumentPage.jsx'),
  styleguide: () => import('./pages/Styleguide.jsx'),
  notFound: () => import('./pages/NotFound.jsx'),
}

// The address decides; an unknown address gets the 404 page.
const root = document.getElementById('root')
const found = findPage(currentPath())
const name = found?.name ?? 'notFound'

// Pick the ready-made HTML up only when it is the HTML of this very page.
// People who ask their system for less motion get the page drawn afresh: for them it is built without animations.
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const ready = root.dataset.ready === name && !lessMotion
// Ready-made HTML of another page (a hosting that answers every unknown address with the home page): take it away.
if (root.dataset.ready && root.dataset.ready !== name) root.replaceChildren()

const load = files[name] ?? files.notFound
// A page made from a template (a case study, a blog post) also downloads its own content file.
Promise.all([load(), found?.load?.()]).then(([file, data]) => {
  const page = <Root name={name} View={file.default} data={data} />
  if (ready) {
    setStartsFromReadyHtml(true)
    // startTransition: the pick-up is done in small steps, so the page keeps answering to taps and scrolling meanwhile.
    startTransition(() => {
      hydrateRoot(root, page)
    })
  } else {
    createRoot(root).render(page)
  }
})

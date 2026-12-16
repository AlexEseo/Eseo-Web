// Entry point: loads styles and shows the page that matches the address.
//   /            → home (App)
//   /about       → About
//   /privacy     → Privacy Policy
//   /legal       → Legal Notice
//   /styleguide  → component showcase
//   anything else → 404
// The list of addresses lives in src/lib/pages.js (the header and footer menu uses the same list).
// Each page also has its own HTML file (about/index.html, privacy/index.html, legal/index.html, 404.html) with the right title,
// so the pages work on any static hosting without extra settings.
// Speed: every page lives in its own file and a visitor downloads only the page they opened.
// The HTML file of a page also names that page's file (the first <script> line), so it downloads
// at the same time as this one instead of after it.
// Speed: home, About, Privacy and Legal come as ready-made HTML (scripts/prerender.mjs), so the text is visible
// before this code arrives. Then the code picks that HTML up as it is ("hydrate") instead of drawing the page again.
import { startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/globals.css'
import { Root } from './Root.jsx'
import { pages, currentPath } from './lib/pages'
import { setStartsFromReadyHtml } from './lib/ready-html'

const files = {
  home: () => import('./App.jsx'),
  about: () => import('./pages/About.jsx'),
  privacy: () => import('./pages/DocumentPage.jsx'),
  legal: () => import('./pages/DocumentPage.jsx'),
  styleguide: () => import('./pages/Styleguide.jsx'),
  notFound: () => import('./pages/NotFound.jsx'),
}

// The address decides; for an unknown address the HTML file names its page (<div id="root" data-page="notFound">).
const root = document.getElementById('root')
const name = pages[currentPath()] ?? root.dataset.page ?? 'notFound'

// Pick the ready-made HTML up only when it is the HTML of this very page.
// People who ask their system for less motion get the page drawn afresh: for them it is built without animations.
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const ready = root.dataset.ready === name && !lessMotion
// Ready-made HTML of another page (a hosting that answers every unknown address with the home page): take it away.
if (root.dataset.ready && root.dataset.ready !== name) root.replaceChildren()

const load = files[name] ?? files.notFound
load().then((file) => {
  const page = <Root name={name} View={file.default} />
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

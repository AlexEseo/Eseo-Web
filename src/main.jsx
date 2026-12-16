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
import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/globals.css'
import site from './content/site.json'
import { pages, currentPath } from './lib/pages'
const App = lazy(() => import('./App.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const DocumentPage = lazy(() => import('./pages/DocumentPage.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Styleguide = lazy(() => import('./pages/Styleguide.jsx'))

// The address decides; for an unknown address the HTML file names its page (<div id="root" data-page="notFound">).
const root = document.getElementById('root')
const page = pages[currentPath()] ?? root.dataset.page ?? 'notFound'

function Page() {
  if (page === 'home') return <App />
  if (page === 'about') return <About />
  if (page === 'privacy') return <DocumentPage text={site.privacy} />
  if (page === 'legal') return <DocumentPage text={site.legal} />
  if (page === 'styleguide') return <Styleguide />
  return <NotFound />
}

createRoot(root).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>,
)

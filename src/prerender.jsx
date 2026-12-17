// Builds the ready-made HTML of a page. Runs only when the site is published (scripts/prerender.mjs), never in the browser.
// It shows the same Root as main.jsx and returns the result as text.
import { renderToString } from 'react-dom/server'
import { Root } from './Root.jsx'
import App from './App.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Success from './pages/Success.jsx'
import Blog from './pages/Blog.jsx'
import Article from './pages/Article.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import DocumentPage from './pages/DocumentPage.jsx'
import { allPages, setPath } from './lib/pages'
import { readTokensFrom } from './lib/motion-tokens'
import tokens from './styles/tokens.css?raw'

const views = { home: App, about: About, contact: Contact, success: Success, blog: Blog, article: Article, caseStudy: CaseStudy, privacy: DocumentPage, legal: DocumentPage }

// The list of pages, for scripts/prerender.mjs (it makes one HTML file per page).
export { allPages }

// page: one entry of allPages(). Returns the finished page as HTML text.
export async function render(page) {
  setPath(page.path)
  readTokensFrom(tokens)
  const data = await page.load?.()
  return renderToString(<Root name={page.name} View={views[page.name]} data={data} />)
}

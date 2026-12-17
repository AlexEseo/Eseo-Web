// Builds the ready-made HTML of a page. Runs only when the site is published (scripts/prerender.mjs), never in the browser.
// It shows the same Root as main.jsx and returns the result as text.
import { renderToString } from 'react-dom/server'
import { Root } from './Root.jsx'
import App from './App.jsx'
import About from './pages/About.jsx'
import DocumentPage from './pages/DocumentPage.jsx'
import { setPath } from './lib/pages'
import { readTokensFrom } from './lib/motion-tokens'
import tokens from './styles/tokens.css?raw'

const views = { home: App, about: About, privacy: DocumentPage, legal: DocumentPage }

// name: page name from src/lib/pages.js; path: its address, e.g. "/about" (the menu highlights the open page by it).
export function render(name, path) {
  setPath(path)
  readTokensFrom(tokens)
  return renderToString(<Root name={name} View={views[name]} />)
}

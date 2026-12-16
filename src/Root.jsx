// Root: one page of the site by its name. Used in two places that must show exactly the same thing:
//   main.jsx      — in the visitor's browser
//   prerender.jsx — when the site is published, to build the ready-made HTML of a page
// Props: name ("home" | "about" | "privacy" | "legal" | "styleguide" | "notFound"), View (the page component).
import { StrictMode, useEffect } from 'react'
import site from './content/site.json'
import { setStartsFromReadyHtml } from './lib/ready-html'

function Root({ name, View }) {
  // Once the page is running, new blocks behave as usual (see lib/ready-html.js).
  useEffect(() => setStartsFromReadyHtml(false), [])
  return (
    <StrictMode>
      {name === 'privacy' || name === 'legal' ? <View text={site[name]} /> : <View />}
    </StrictMode>
  )
}

export { Root }

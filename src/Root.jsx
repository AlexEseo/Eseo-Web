// Root: one page of the site by its name. Used in two places that must show exactly the same thing:
//   main.jsx      — in the visitor's browser
//   prerender.jsx — when the site is published, to build the ready-made HTML of a page
// Props: name (page name from src/lib/pages.js), View (the page component),
//        data (content of a page made from a template, e.g. one blog post; passed to the page as "data").
import { StrictMode, useEffect } from 'react'
import site from './content/site.json'
import { setStartsFromReadyHtml } from './lib/ready-html'

function Root({ name, View, data }) {
  // Once the page is running, new blocks behave as usual (see lib/ready-html.js).
  useEffect(() => setStartsFromReadyHtml(false), [])
  return (
    <StrictMode>
      {name === 'privacy' || name === 'legal' ? <View text={site[name]} /> : <View data={data} />}
    </StrictMode>
  )
}

export { Root }

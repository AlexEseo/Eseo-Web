// Links to pages from cards and buttons (blog posts, case studies), only when the page already exists.
// While a page is not built yet, the card or button is still shown, but does nothing (so nobody lands on a 404 page).
// A page exists when it is in src/lib/pages.js — for posts and case studies: when its content file exists.
// pageHref('/insights')             → "/insights"            (or nothing while that page does not exist)
// pageHref('/insights', 'my-post')  → "/insights/my-post"
import { pageExists } from '@/lib/pages'

export function pageHref(base, slug) {
  const href = slug ? `${base}/${slug}` : base
  return pageExists(href) ? href : undefined
}

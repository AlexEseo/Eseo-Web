// Links to pages that are planned but not built yet (the blog and the case study pages).
// The addresses and the on/off switch live in site.json → "routes":
//   "live": false — the page does not exist yet: buttons, cards and links that lead to it are shown, but do nothing
//                   (so nobody lands on a 404 page);
//   "live": true  — they become real links. Switch it on when the page is published.
// pageHref('insights')             → "/insights"            (or nothing while the page is off)
// pageHref('insights', 'my-post')  → "/insights/my-post"
import site from '@/content/site.json'

export function pageHref(page, slug) {
  const route = site.routes?.[page]
  if (!route?.live) return undefined
  return slug ? `${route.path}/${slug}` : route.path
}

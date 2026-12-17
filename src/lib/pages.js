// Pages of the site: address → page name. One list for two jobs:
//   1. main.jsx uses it to show the page that matches the address;
//   2. the menu in the header and footer shows a link only when its address is in this list,
//      so the menu can never lead to a page that does not exist yet.
// To add a page: add its address here, show it in main.jsx, and add its HTML file (see vite.config.js).
// In that HTML file keep two <script> lines, like in about/index.html: the page's own file first, then main.jsx.
const pages = {
  '/': 'home',
  '/about': 'about',
  '/privacy': 'privacy',
  '/legal': 'legal',
  '/styleguide': 'styleguide',
}

// The address of the open page without the trailing slash: "/about/" and "/about/index.html" → "/about".
// When ready-made HTML is built at publish time there is no browser, so the address is given by hand (setPath).
let givenPath = null
const setPath = (path) => {
  givenPath = path
}
const currentPath = () => givenPath ?? (window.location.pathname.replace(/\/(index\.html)?$/, '') || '/')

// Menu links (site.json → nav) whose pages already exist.
const liveNav = (nav) => nav.filter((link) => link.href in pages)

export { pages, currentPath, setPath, liveNav }

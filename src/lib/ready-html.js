// "Ready-made HTML": home, About, Privacy and Legal are turned into finished HTML when the site is published
// (scripts/prerender.mjs), so a visitor sees the text right away, before the code has downloaded.
// When the code arrives it picks that HTML up as it is instead of drawing the page again.
// This file only remembers one thing: is the page being started from such HTML right now?
// Blocks that fade in (components/motion/reveal.jsx) ask it, so they do not hide text the visitor already sees.
let starting = typeof window === 'undefined' // true while the HTML itself is being built

const startsFromReadyHtml = () => starting
const setStartsFromReadyHtml = (value) => {
  starting = value
}

export { startsFromReadyHtml, setStartsFromReadyHtml }

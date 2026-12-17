// Animation values for Motion, read from tokens.css so durations and easings are changed in one place.
// Motion needs seconds and numbers, so CSS values like "600ms" and "cubic-bezier(...)" are converted here.
// In the browser the values are read from the page. When ready-made HTML is built at publish time there is
// no browser, so the same values are read from the text of tokens.css (readTokensFrom, called in prerender.jsx).
let css = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();
let rootFontSize = () =>
  parseFloat(getComputedStyle(document.documentElement).fontSize);
const seconds = (v) =>
  v.endsWith("ms") ? parseFloat(v) / 1000 : parseFloat(v);
const bezier = (v) => (v.match(/-?[\d.]+/g) ?? [0, 0, 1, 1]).map(Number);
const rem = (v) => parseFloat(v) * rootFontSize();

export function readTokensFrom(text) {
  css = (name) => (text.match(new RegExp(`(?<![\\w-])${name}:\\s*([^;]+);`))?.[1] ?? "").trim();
  rootFontSize = () => 16; // the browser default (1rem)
  cache = undefined;
}

let cache;
export function motionTokens() {
  if (!cache) {
    cache = {
      fast: seconds(css("--duration-fast")),
      base: seconds(css("--duration-base")),
      slow: seconds(css("--duration-slow")),
      reveal: seconds(css("--duration-reveal")),
      easeOut: bezier(css("--ease-out")),
      easeStandard: bezier(css("--ease-standard")),
      revealDistance: rem(css("--motion-reveal-distance")),
      stagger: seconds(css("--motion-stagger")),
    };
  }
  return cache;
}

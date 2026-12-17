// PageShell: what every page shares — Header, Footer (with the site menu) and the "Let's talk" form, plus the chosen currency.
// It also switches on Motion animations in the light mode (LazyMotion), so the site stays small.
// The animation part downloads together with the rest of the page: texts fade in with it,
// so loading it later only made them appear later.
// Home, Privacy, Legal and 404 all use it, so the header, footer and form behave the same everywhere.
// Props:
//   footer:   false hides the footer (404 page, as in Figma)
//   fill:     true makes the page at least as tall as the screen: the content takes the free height and the
//             footer sits at the bottom of the screen (Contact: a short page should not end halfway down)
//   children: a function that gets { openTalk, currency, setCurrency } and returns the page content,
//             e.g. {({ openTalk }) => <Hero onCta={openTalk} />}
import { useState } from 'react'
import { LazyMotion, domAnimation } from 'motion/react'
import site from '@/content/site.json'
import { Footer } from '@/components/sections/Footer'
import { Header } from '@/components/sections/Header'
import { LetsTalk } from '@/components/sections/LetsTalk'
import { currentPath, liveNav } from '@/lib/pages'
import { cn } from '@/lib/utils'

function PageShell({ footer = true, fill = false, children }) {
  const [currency, setCurrency] = useState(site.defaultCurrency)
  const [talkOpen, setTalkOpen] = useState(false)
  const openTalk = () => setTalkOpen(true)

  const chrome = {
    text: { ...site.header, ...site.footer, logoAlt: site.brand.logoAlt },
    // Menu links: only the pages that already exist (src/lib/pages.js); the open page is highlighted in the header.
    nav: liveNav(site.nav),
    current: currentPath(),
    currencies: site.currencies,
    currency,
    onCurrencyChange: setCurrency,
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <div className={cn(fill && 'flex min-h-svh flex-col')}>
        <Header {...chrome} onCta={openTalk} />
        <main className={cn('overflow-x-clip', fill && 'flex flex-1 flex-col')}>{children({ openTalk, currency, setCurrency })}</main>
        {footer && <Footer {...chrome} />}
      </div>
      <LetsTalk text={site.form} open={talkOpen} onOpenChange={setTalkOpen} />
    </LazyMotion>
  )
}

export { PageShell }

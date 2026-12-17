// Header: top bar of the site. Figma "Header" (desktop) and "Header / mobile" (Menu=Closed / Menu=Open).
// Desktop: logo left; the site menu (Figma layer "Nav") in the middle; currency pill, thin line and "Let's talk" button right.
// Phone: logo and a round menu button; the menu opens as a panel over the page (the page does not move)
// with currency, a wide button and links (email, Privacy Policy, Legal Notice — as in Figma "Menu=Open";
// the site menu is not in the phone panel in Figma, on phones it is in the footer). A tap outside the panel or Esc closes it.
// Stays on top of the page while scrolling.
// Props:
//   text:       site.header + site.footer + site.brand (from site.json): cta, currencyLabel, navLabel, menuOpen, menuClose, email, links, logoAlt
//   nav:        menu links [{ label, href }] (site.json → nav; PageShell passes only the pages that exist). No links — no menu.
//   current:    address of the open page; its menu link is blue
//   currencies: site.currencies; currency / onCurrencyChange: the chosen currency (shared with the footer and the Planner)
//   onCta:      what "Let's talk" does (opens the form)
//   defaultOpen: true shows the phone menu open and in place, not over the page (for /styleguide)
import { useEffect, useState } from 'react'
import { Collapsible } from 'radix-ui'
import IconClose from '@/components/icons/IconClose'
import IconMenu from '@/components/icons/IconMenu'
import { Button } from '@/components/ui/button'
import { CurrencySelect } from '@/components/ui/currency-select'
import { Divider } from '@/components/ui/divider'
import { Logo } from '@/components/ui/logo'
import { NavLinks } from '@/components/ui/nav-links'
import { cn } from '@/lib/utils'

function Header({ text, nav, current, currencies, currency, onCurrencyChange, onCta, defaultOpen = false, className }) {
  const [open, setOpen] = useState(defaultOpen)

  // Esc closes the phone menu.
  useEffect(() => {
    if (!open || defaultOpen) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, defaultOpen])
  const currencyPicker = (
    <CurrencySelect
      size="m"
      currencies={currencies}
      value={currency}
      onValueChange={onCurrencyChange}
      aria-label={text.currencyLabel}
    />
  )

  return (
    <header data-slot="header" className={cn('sticky top-0 z-40 bg-gray-0', className)}>
      {/* Desktop */}
      <div className="hidden px-10 py-5 md:block lg:px-20">
        <div className="mx-auto flex max-w-(--container-page) items-center justify-between gap-4 lg:gap-8">
          <Logo alt={text.logoAlt} />
          <NavLinks links={nav} current={current} aria-label={text.navLabel} />
          <div className="flex items-center gap-4">
            {currencyPicker}
            <span aria-hidden="true" className="self-stretch border-l border-gray-200" />
            <Button variant="primary" size="m" onClick={onCta}>
              {text.cta}
            </Button>
          </div>
        </div>
      </div>

      {/* Phone */}
      <Collapsible.Root open={open} onOpenChange={setOpen} className="relative md:hidden">
        {/* Invisible layer under the open menu: a tap outside the panel closes it */}
        {open && !defaultOpen && <div aria-hidden="true" className="fixed inset-0 -z-10" onClick={() => setOpen(false)} />}
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <Logo alt={text.logoAlt} />
          <Collapsible.Trigger
            aria-label={open ? text.menuClose : text.menuOpen}
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-gray-100 text-gray-900 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600"
          >
            {open ? <IconClose /> : <IconMenu />}
          </Collapsible.Trigger>
        </div>
        <Collapsible.Content
          className={cn(
            'flex flex-col gap-6 bg-gray-0 px-5 pt-2 pb-8',
            !defaultOpen && 'absolute inset-x-0 top-full border-b border-gray-200 shadow-card',
          )}
        >
          <div className="flex">{currencyPicker}</div>
          <Button
            variant="primary"
            size="m"
            className="h-button-white w-full"
            onClick={() => {
              setOpen(false)
              onCta?.()
            }}
          >
            {text.cta}
          </Button>
          <Divider />
          <nav className="flex flex-col items-start gap-3 text-body-14 text-gray-600">
            <a href={`mailto:${text.email}`} className="hover:text-gray-900">
              {text.email}
            </a>
            {text.links.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-gray-900">
                {link.label}
              </a>
            ))}
          </nav>
        </Collapsible.Content>
      </Collapsible.Root>

      <Divider />
    </header>
  )
}

export { Header }

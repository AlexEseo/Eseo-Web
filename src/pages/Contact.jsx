// Contact: the Contact page (/contact). Figma page "Contacts" (frames "Contacts" and "Contacts · mobile").
// Desktop (from 1024): two columns — on the left the heading and the contact details, on the right the
// "Book an intro call" card. Phone and tablet: one column — heading, the card, then the contact details.
// Times are in US Central Time: it is written in "Working hours" and next to the time field. Texts: site.json → contact; form texts: site.json → form.
// No footer (decided in review): the page fills the screen and the content sits in the middle of it (PageShell fill),
// like the 404 and "Request received" pages. The menu in the header still leads everywhere.
// Desktop decor: ContactBackdrop — floating gradient circles and glass orbs as on Home, light parallax on mouse move.
// Desktop: the content sits a little above the middle (less space on top than below, the decor moves up with it),
// so with the header it looks centred on the screen.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { CallRequest } from '@/components/sections/CallRequest'
import { ContactBackdrop } from '@/components/ui/contact-backdrop'
import { InfoTable } from '@/components/ui/info-table'
import { SectionLabel } from '@/components/ui/section-label'

export default function Contact() {
  const text = site.contact
  useEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  return (
    <PageShell fill footer={false}>
      {() => (
        <section className="relative isolate flex flex-1 flex-col justify-center overflow-hidden px-5 pt-10 pb-16 md:px-10 md:py-24 lg:px-20 lg:pt-10 lg:pb-38">
          {/* Desktop: floating circles and glass orbs on the right half, with a light parallax (as on Home) */}
          <ContactBackdrop className="inset-y-0 right-0 -z-10 hidden w-1/2 -translate-y-14 lg:block" />
          {/* Phone and tablet: the left column "dissolves" (contents) so its two parts can sit above and below the card. */}
          <div className="mx-auto flex max-w-(--container-page) flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
            <div className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-12">
              <div className="order-1 flex flex-col gap-4">
                <SectionLabel>{text.label}</SectionLabel>
                <h1 className="text-display-48-page font-semibold text-gray-900 lg:whitespace-pre-line">{text.title}</h1>
                <p className="text-body-16 text-gray-600">{text.body}</p>
              </div>
              <InfoTable rows={text.details} className="order-3" />
            </div>
            <div className="order-2 lg:flex-1">
              <CallRequest text={text.card} form={site.form} />
            </div>
          </div>
        </section>
      )}
    </PageShell>
  )
}

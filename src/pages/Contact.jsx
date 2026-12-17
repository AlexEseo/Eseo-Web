// Contact: the Contact page (/contact). Figma page "Contacts" (frames "Contacts" and "Contacts · mobile").
// Desktop (from 1024): two columns — on the left the heading and the contact details, on the right the
// "Book an intro call" card. Phone and tablet: one column — heading, the card, then the contact details.
// Times are in US Central Time: it is written in "Working hours" and next to the time field. Texts: site.json → contact; form texts: site.json → form.
// No footer (decided in review): the page fills the screen and the content sits in the middle of it (PageShell fill),
// like the 404 and "Request received" pages. The menu in the header still leads everywhere.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { CallRequest } from '@/components/sections/CallRequest'
import { InfoTable } from '@/components/ui/info-table'
import { SectionLabel } from '@/components/ui/section-label'
import { GlassOrb } from '@/components/ui/glass-orb'

// DRAFT decor: ?v=a blue circles (Closing), ?v=b glass orbs (Hero), ?v=c both
function DraftDecor() {
  const v = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('v') || 'c' : 'c'
  const blobs = v !== 'b'
  const orbs = v !== 'a'
  const circles = [
    ['--gradient-closing-medium', '48%', '-12%', '34rem', 0],
    ['--gradient-closing-large', '72%', '38%', '30rem', 1],
    ['--gradient-closing-small', '90%', '8%', '9rem', 2],
  ]
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden lg:block">
      {blobs && circles.map(([t, l, tp, s, i]) => (
        <span key={t} className="absolute animate-float rounded-full [--motion-float-distance:var(--motion-float-distance-large)] [animation-duration:var(--duration-float-slow)]" style={{ left: l, top: tp, width: s, aspectRatio: '1', backgroundImage: `var(${t})`, animationDelay: `calc(var(--duration-float-slow) * ${-i / 3})` }} />
      ))}
      {orbs && (<>
        <span className="absolute animate-float" style={{ left: '44%', top: '24%' }}><GlassOrb size="s" /></span>
        <span className="absolute animate-float [animation-delay:var(--duration-float-offset)]" style={{ left: '86%', top: '66%' }}><GlassOrb size="l" /></span>
      </>)}
    </div>
  )
}

export default function Contact() {
  const text = site.contact
  useEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  return (
    <PageShell fill footer={false}>
      {() => (
        <section className="relative isolate overflow-hidden flex flex-1 flex-col justify-center px-5 pt-10 pb-16 md:px-10 md:py-24 lg:px-20">
          <DraftDecor />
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

// CaseResults: three case study cards with result numbers. Figma Home → "Case studies · results".
// Sits after "4 channels · One commercial direction." and before the client testimonials.
// Desktop: three cards in a row. Phone and tablet: cards one under another, full width.
// The menu link "Case studies" leads here (/#case-studies): there is no separate list page of case studies.
// "Read the case" does nothing until the case study pages are built (src/lib/pages.js).
// Props: text (site.caseResults from site.json).
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/reveal'
import { CaseStudyCard } from '@/components/ui/case-study-card'
import { SectionHeading } from '@/components/ui/section-heading'
import { SectionLabel } from '@/components/ui/section-label'
import { pageHref } from '@/lib/page-links'

function CaseResults({ text }) {
  return (
    <section id="case-studies" data-slot="case-results" className="scroll-mt-header px-5 py-16 md:px-10 md:py-24 lg:px-20">
      <div className="mx-auto flex max-w-(--container-page) flex-col gap-8 md:gap-12">
        <Reveal className="flex flex-col items-start gap-4">
          <SectionLabel>{text.label}</SectionLabel>
          <SectionHeading align="left" title={text.title} description={text.description} />
        </Reveal>
        <RevealGroup as="ul" className="grid gap-3 lg:grid-cols-3 lg:gap-5">
          {text.items.map(({ slug, ...item }) => (
            <RevealItem as="li" key={slug} className="flex">
              <CaseStudyCard {...item} linkLabel={text.linkLabel} href={pageHref('/case-studies', slug)} className="w-full" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}

export { CaseResults }

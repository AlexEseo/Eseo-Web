// CaseStudy: one case study page (/case-studies/<slug>). Figma page "Case studies" (three frames, desktop only).
// One template for every case: the texts and numbers come from the case's own file
// src/content/case-studies/<slug>.json (passed in as "data"); shared headings from site.json → caseStudy.
// To add a case: add its file there (and its card in site.json → caseResults.items) — the page appears by itself.
// Order (Figma): back link, label, title, summary, facts; three result cards; cover photo;
// "At a glance" on the left and the story on the right (challenge, steps, what got in the way, chart, results, quote);
// the other case studies; the closing block.
// Phone and tablet (not drawn in Figma): everything in one column, "At a glance" before the story.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { Reveal } from '@/components/motion/reveal'
import { Closing } from '@/components/sections/Closing'
import { CaseChart } from '@/components/ui/case-chart'
import { CaseMeta } from '@/components/ui/case-meta'
import { CaseQuote } from '@/components/ui/case-quote'
import { CaseResultCard } from '@/components/ui/case-result-card'
import { CaseStep } from '@/components/ui/case-step'
import { CaseStudyCard } from '@/components/ui/case-study-card'
import { InfoTable } from '@/components/ui/info-table'
import { Link } from '@/components/ui/link'
import { SectionHeading } from '@/components/ui/section-heading'
import { SectionLabel } from '@/components/ui/section-label'
import { currentPath } from '@/lib/pages'
import { pageHref } from '@/lib/page-links'

function Part({ title, children }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="text-header-28 font-semibold text-gray-900">{title}</h2>
      {children}
    </section>
  )
}

const Paragraphs = ({ items }) => items.map((text) => <p key={text} className="text-article-18 text-gray-600">{text}</p>)

export default function CaseStudy({ data }) {
  const text = site.caseStudy
  const slug = currentPath().split('/').pop()
  const others = site.caseResults.items.filter((item) => item.slug !== slug)

  useEffect(() => {
    document.title = data.metaTitle
  }, [data.metaTitle])

  return (
    <PageShell>
      {({ openTalk }) => (
        <>
          <section className="px-5 pt-10 pb-8 md:px-10 md:pt-16 md:pb-12 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) flex-col gap-8">
              <Link href={text.backHref} className="self-start">
                {text.back}
              </Link>
              <div className="flex max-w-(--container-case-intro) flex-col gap-4">
                <SectionLabel>{data.label}</SectionLabel>
                <h1 className="text-display-48-page font-semibold text-gray-900 md:whitespace-pre-line">{data.title}</h1>
                <p className="text-article-20 text-gray-600">{data.summary}</p>
              </div>
              <CaseMeta items={data.meta} />
            </div>
          </section>

          <section className="px-5 pb-8 md:px-10 md:pb-12 lg:px-20">
            <ul className="mx-auto grid max-w-(--container-page) gap-3 md:grid-cols-3 md:gap-5">
              {data.results.map((r) => (
                <li key={r.label} className="flex">
                  <CaseResultCard {...r} className="w-full" />
                </li>
              ))}
            </ul>
          </section>

          <div className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <img
              src={data.cover}
              alt={data.coverAlt}
              width="1600"
              height="1067"
              fetchPriority="high"
              className="mx-auto aspect-case-cover-sm w-full max-w-(--container-page) rounded-24 object-cover md:aspect-case-cover"
            />
          </div>

          <div className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
              <aside className="flex flex-col gap-4 rounded-20 bg-gray-50 p-6 lg:w-(--container-case-aside) lg:shrink-0">
                <h2 className="text-header-20 font-semibold text-gray-900">{text.glance}</h2>
                <InfoTable rows={data.glance} stacked lastLine={false} />
              </aside>
              <article className="flex min-w-0 flex-1 flex-col gap-12 md:gap-16">
                <Part title={text.challenge}>
                  <Paragraphs items={data.challenge} />
                </Part>
                <Part title={text.steps}>
                  <ol className="flex flex-col gap-7">
                    {data.steps.map((step, i) => (
                      <CaseStep key={step.title} number={String(i + 1).padStart(2, '0')} {...step} />
                    ))}
                  </ol>
                </Part>
                <Part title={text.obstacles}>
                  <Paragraphs items={data.obstacles} />
                </Part>
                <CaseChart chart={data.chart} month={text.month} monthShort={text.monthShort} />
                <Part title={text.results}>
                  <p className="text-article-18 text-gray-600">{data.outcome}</p>
                  <InfoTable rows={data.resultRows} topLine={false} lastLine={false} />
                </Part>
                <CaseQuote {...data.quote} />
              </article>
            </div>
          </div>

          <section className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
            <div className="mx-auto flex max-w-(--container-page) flex-col gap-8 md:gap-12">
              <Reveal className="flex flex-col items-start gap-4">
                <SectionLabel>{text.moreLabel}</SectionLabel>
                <SectionHeading align="left" title={text.moreTitle} />
              </Reveal>
              <ul className="grid gap-3 md:grid-cols-2 md:gap-5">
                {others.map(({ slug: other, ...item }) => (
                  <li key={other} className="flex">
                    <CaseStudyCard {...item} linkLabel={site.caseResults.linkLabel} href={pageHref('/case-studies', other)} className="w-full" />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <Closing text={site.closing} onCta={openTalk} />
        </>
      )}
    </PageShell>
  )
}

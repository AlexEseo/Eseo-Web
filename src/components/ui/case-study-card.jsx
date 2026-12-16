// CaseStudyCard: short teaser of a case study. Figma "Case study card":
// two big result numbers with labels, a line under them, the title (niche), a one-line description and a link to the case.
// Props (same names as the Figma component properties, texts come from site.json):
//   metric1Value, metric1Label, metric2Value, metric2Label
//   title, description
//   linkLabel: text of the link ("Read the case")
//   href:      address of the case page. Without it the link is shown but does nothing (the page is not built yet).
//   className
// The numbers stand side by side; if the card gets too narrow for both, the second one moves under the first.
import { Link } from '@/components/ui/link'
import { cn } from '@/lib/utils'

function Metric({ value, label, className }) {
  return (
    <div className={cn('flex flex-col-reverse gap-1', className)}>
      <dt className="text-body-14 text-gray-500">{label}</dt>
      <dd className="text-display-48 font-semibold whitespace-nowrap text-gray-900">{value}</dd>
    </div>
  )
}

function CaseStudyCard({ metric1Value, metric1Label, metric2Value, metric2Label, title, description, linkLabel, href, className }) {
  return (
    <article
      data-slot="case-study-card"
      className={cn('flex flex-col items-start gap-5 rounded-20 border border-gray-200 bg-gray-0 p-6', className)}
    >
      {/* Between 1024 and 1280 three cards in a row are too narrow for two numbers side by side, so they stack. */}
      <dl className="flex w-full flex-wrap gap-x-4 gap-y-3 border-b border-gray-200 pb-5 lg:max-xl:flex-col">
        <Metric value={metric1Value} label={metric1Label} className="min-w-case-metric" />
        <Metric value={metric2Value} label={metric2Label} className="flex-1" />
      </dl>
      <div className="flex flex-col gap-1">
        <h3 className="text-body-16 font-semibold text-gray-900">{title}</h3>
        <p className="text-body-14 text-gray-600">{description}</p>
      </div>
      {linkLabel && (
        <Link href={href} className={cn('mt-auto', !href && 'pointer-events-none')}>
          {linkLabel}
        </Link>
      )}
    </article>
  )
}

export { CaseStudyCard }

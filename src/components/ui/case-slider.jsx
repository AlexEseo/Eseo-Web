// CaseSlider: client testimonial cards in an endless slider. Figma "Case studies" (Device=Desktop / Mobile).
// Desktop: three cards are visible, round arrows sit on the left and right edges, dots below (one dot per card).
// Phone: one card plus the edge of the next one, swipe to scroll, dots below.
// The slider itself (scrolling, endless loop, arrows, dots) is the shared CardSlider; this file only sets
// the testimonial look: card width, and the strip running into the section side padding and fading out there
// (token --mask-slider-fade), so cards are never cut off with a hard edge.
// Props:
//   items:  list of { name, company, photo, quote, metric } (site.json → caseStudies.items)
//   labels: { previous, next, goTo } — texts for screen readers (site.json → caseStudies)
//   className
import { CardSlider } from '@/components/ui/card-slider'
import { CaseCard } from '@/components/ui/case-card'
import { cn } from '@/lib/utils'

function CaseSlider({ items, labels, className }) {
  return (
    <CardSlider
      loop
      labels={labels}
      className={cn('gap-8', className)}
      trackClassName="-mx-5 scroll-px-5 gap-3 px-5 [mask-image:var(--mask-slider-fade)] md:-mx-10 md:scroll-px-10 md:gap-5 md:px-10 lg:-mx-20 lg:scroll-px-20 lg:px-20"
      slideClassName="w-case-card-sm md:w-case-card"
      arrowClassName="top-1/2 -translate-y-1/2"
    >
      {items.map((item) => (
        <CaseCard key={item.name} {...item} className="w-full" />
      ))}
    </CardSlider>
  )
}

export { CaseSlider }

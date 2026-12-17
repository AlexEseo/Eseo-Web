// CaseCard: client testimonial card. Figma "Case card": photo, name and company on top, the quote below.
// Height: the slider makes every card as tall as the one with the longest quote (Figma: the card hugs its text).
// Props: name, company, photo (image path), quote (texts from site.json), className.
import { cn } from '@/lib/utils'

function CaseCard({ name, company, photo, quote, className }) {
  return (
    <figure data-slot="case-card" className={cn('flex flex-col gap-6 rounded-20 border border-gray-200 bg-gray-0 p-8', className)}>
      <figcaption className="flex items-center gap-3">
        <img src={photo} alt="" className="size-10 shrink-0 rounded-full object-cover" loading="lazy" />
        <span className="flex flex-col gap-0.5">
          <span className="text-body-14 font-semibold text-gray-900">{name}</span>
          <span className="text-body-12 font-medium text-gray-500">{company}</span>
        </span>
      </figcaption>
      <blockquote className="text-body-14 text-gray-600">{quote}</blockquote>
    </figure>
  )
}

export { CaseCard }

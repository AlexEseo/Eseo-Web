// CaseQuote: the client's words at the end of a case study. Figma "Case / Client quote":
// the quote in large text, then a round blue badge with initials, the person's role and company.
// Props: text, name, role, initials (texts from the case file), className.
import { cn } from '@/lib/utils'

function CaseQuote({ text, name, role, initials, className }) {
  return (
    <figure data-slot="case-quote" className={cn('flex flex-col gap-6 rounded-20 bg-gray-50 p-6 md:p-8', className)}>
      <blockquote className="text-article-22 font-medium text-gray-900">{text}</blockquote>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-body-14 font-semibold text-brand-600">
          {initials}
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-body-16 font-semibold text-gray-900">{name}</span>
          <span className="text-body-14 text-gray-600">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export { CaseQuote }

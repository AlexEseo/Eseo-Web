// CaseStep: one numbered step in "What we did" on a case study page. Figma "Case / Step":
// small blue number on the left, title and text on the right.
// Props: number ("01"), title, text, className.
import { cn } from '@/lib/utils'

function CaseStep({ number, title, text, className }) {
  return (
    <li data-slot="case-step" className={cn('flex gap-4', className)}>
      <span className="w-step-number shrink-0 pt-1 text-label-12 font-semibold text-brand-600">{number}</span>
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-header-20 font-semibold text-gray-900">{title}</h3>
        <p className="text-article-18 text-gray-600">{text}</p>
      </div>
    </li>
  )
}

export { CaseStep }

// CaseResultCard: one headline result on a case study page. Figma "Case / Result card":
// big number, the metric name and the comparison period, in a white card with a thin border.
// Props: value ("+12%"), label ("Leads"), caption ("6 months vs. the previous 6 months"), className.
import { cn } from '@/lib/utils'

function CaseResultCard({ value, label, caption, className }) {
  return (
    <div data-slot="case-result-card" className={cn('flex flex-col gap-2 rounded-20 border border-gray-200 bg-gray-0 p-6', className)}>
      <p className="text-display-48 font-semibold text-gray-900 tabular-nums">{value}</p>
      <p className="text-body-16 font-semibold text-gray-900">{label}</p>
      <p className="text-body-14 text-gray-500">{caption}</p>
    </div>
  )
}

export { CaseResultCard }

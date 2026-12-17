// CaseMeta: the row of short facts under a case study title (Industry, Market, Channels, Duration).
// Figma "Case / Meta item": small grey label above the value. Desktop: one row, 48 apart.
// Phone: two columns.
// Props: items — [{ label, value }] from the case file, className.
import { cn } from '@/lib/utils'

function CaseMeta({ items = [], className }) {
  return (
    <dl data-slot="case-meta" className={cn('grid grid-cols-2 gap-x-6 gap-y-5 md:flex md:flex-wrap md:gap-x-12', className)}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <dt className="text-label-12 font-semibold text-gray-500">{item.label}</dt>
          <dd className="text-body-16 text-gray-900">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { CaseMeta }

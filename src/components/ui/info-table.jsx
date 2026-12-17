// InfoTable: a list of "label — value" rows with lines between them. Figma "Info table" made of "Info row".
// Phone: label above value (Info row / Layout=Stacked). From tablet up: label left, value right (Layout=Horizontal).
// Props:
//   rows:     [{ label, value }] (texts from site.json); emails inside values become links
//   stacked:  true keeps label above value on every screen (case study "At a glance")
//   topLine:  false removes the line above the first row (case study results, as in Figma)
//   lastLine: false removes the line under the last row (case study results and "At a glance", as in Figma)
import { linkEmails } from '@/lib/link-emails'
import { cn } from '@/lib/utils'

function InfoTable({ rows = [], stacked = false, topLine = !stacked, lastLine = true, className }) {
  return (
    <dl data-slot="info-table" className={cn('flex flex-col', topLine && 'border-t border-gray-200', className)}>
      {rows.map((row) => (
        <div
          key={row.label}
          data-slot="info-row"
          className={cn('flex flex-col gap-1 border-b border-gray-200 py-4 text-body-14', !stacked && 'md:flex-row md:gap-6', !lastLine && 'last:border-b-0')}
        >
          <dt className={cn('text-gray-500', !stacked && 'md:w-info-label md:shrink-0')}>{row.label}</dt>
          <dd className={cn('font-medium text-gray-900', !stacked && 'md:flex-1')}>{linkEmails(row.value)}</dd>
        </div>
      ))}
    </dl>
  )
}

export { InfoTable }

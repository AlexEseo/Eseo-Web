// SplitRow: a section row with the heading on the left and the content on the right (Figma About → "Story row", "Company row").
// Desktop: heading column 400 wide, 64 gap, content takes the rest. Phone and tablet: heading above the content.
// Props:
//   label:    small grey label above the title (optional)
//   title:    the heading (typo/header/32, 24 on phones)
//   children: the content on the right (paragraphs, a table...)
//   className (for example another gap on phones)
import { SectionLabel } from '@/components/ui/section-label'
import { cn } from '@/lib/utils'

function SplitRow({ label, title, className, children }) {
  return (
    <div data-slot="split-row" className={cn('flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-16', className)}>
      <div className="flex flex-col gap-4 lg:w-side-heading lg:shrink-0">
        {label && <SectionLabel>{label}</SectionLabel>}
        <h2 className="text-header-32 font-semibold text-gray-900">{title}</h2>
      </div>
      <div className="min-w-0 lg:flex-1">{children}</div>
    </div>
  )
}

export { SplitRow }

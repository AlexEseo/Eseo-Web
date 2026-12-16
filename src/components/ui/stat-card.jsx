// StatCard: white card with a small label, a big number and a caption. Figma "Stat card".
// Props:
//   label, value (e.g. "€1.2m"), caption — texts from site.json; the label is optional
//   size: "m" (default, Figma "Stat card") | "l" — the About page stats (Figma About → "Stat"): rounder corners,
//         more padding, and the number stays 40 on phones too
//   className
import { cn } from '@/lib/utils'

const sizes = {
  m: { card: 'gap-3 rounded-16 p-5', value: 'text-display-40' },
  l: { card: 'gap-2 rounded-20 p-6', value: 'text-display-40-fixed' },
}

function StatCard({ label, value, caption, size = 'm', className }) {
  return (
    <div data-slot="stat-card" className={cn('flex flex-col border border-gray-200 bg-gray-0', sizes[size].card, className)}>
      {label && <p className="text-caption-10 font-bold text-gray-500 capitalize">{label}</p>}
      <p className={cn('font-semibold text-gray-900 tabular-nums', sizes[size].value)}>{value}</p>
      {caption && <p className="text-body-14 text-gray-600">{caption}</p>}
    </div>
  )
}

export { StatCard }

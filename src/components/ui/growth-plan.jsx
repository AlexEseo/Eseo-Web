// GrowthPlan: the "Growth plan" card — a Plan card filled with rows from site.json (Growth plan, Measurement, Budget).
// Figma "Plan card" with three "Plan row". Used in the Closing block and in the About illustration.
// Props: rows — site.json → closing.plan: [{ title, subtitle, checked, badges: [[colour, icon], ...] }]; className.
import { IconBadge } from '@/components/ui/icon-badge'
import { PlanCard } from '@/components/ui/plan-card'
import { PlanRow } from '@/components/ui/plan-row'
import { badgeIcons } from '@/lib/badge-icons'

function GrowthPlan({ rows, className }) {
  return (
    <PlanCard className={className}>
      {rows.map((row) => (
        <PlanRow
          key={row.title}
          title={row.title}
          subtitle={row.subtitle}
          checked={row.checked}
          badges={row.badges.map(([color, icon]) => (
            <IconBadge key={icon} color={color}>
              {badgeIcons[icon]}
            </IconBadge>
          ))}
        />
      ))}
    </PlanCard>
  )
}

export { GrowthPlan }

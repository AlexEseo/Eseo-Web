// AboutStats: three numbers about the company. Figma About → "Stats".
// Desktop: three cards in a row. Phone: one under another.
// Props: stats — site.about.stats from site.json: [{ value, caption }].
import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { StatCard } from '@/components/ui/stat-card'

function AboutStats({ stats }) {
  return (
    <section data-slot="about-stats" className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
      <RevealGroup as="ul" className="mx-auto grid max-w-(--container-page) gap-3 md:grid-cols-3 md:gap-5">
        {stats.map((stat) => (
          <RevealItem as="li" key={stat.caption}>
            <StatCard size="l" value={stat.value} caption={stat.caption} className="h-full" />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}

export { AboutStats }

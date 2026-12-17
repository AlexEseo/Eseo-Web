// AboutHero: first screen of the About page. Figma About → "About hero" (desktop and mobile).
// Page title with a short text on the left, then the "How we work" illustration across the full width.
// Props: text (site.about.hero from site.json), plan (rows of the Growth plan card in the illustration, site.closing.plan).
import { Reveal } from '@/components/motion/reveal'
import { AboutVisual } from '@/components/ui/about-visual'
import { SectionHeading } from '@/components/ui/section-heading'

function AboutHero({ text, plan }) {
  return (
    <section data-slot="about-hero" className="px-5 pt-10 pb-12 md:px-10 md:pt-24 md:pb-16 lg:px-20">
      <div className="mx-auto flex max-w-(--container-page) flex-col gap-8 md:gap-12">
        <Reveal>
          <SectionHeading page align="left" title={text.title} description={text.subtitle} />
        </Reveal>
        <Reveal delay={0.15}>
          <AboutVisual text={text.visual} plan={plan} />
        </Reveal>
      </div>
    </section>
  )
}

export { AboutHero }

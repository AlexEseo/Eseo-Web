// About: the "About" page (/about). Figma page "About" (frames "About" and "About · mobile").
// Sections in the Figma order: hero with the illustration, three numbers, the story, partners and clients,
// legal details, and the same closing block as on the home page. All texts come from site.json → about.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { usePauseOffscreen } from '@/lib/pause-offscreen'
import { AboutHero } from '@/components/sections/AboutHero'
import { AboutStats } from '@/components/sections/AboutStats'
import { AboutStory } from '@/components/sections/AboutStory'
import { AboutCompany } from '@/components/sections/AboutCompany'
import { PartnersClients } from '@/components/sections/PartnersClients'
import { Closing } from '@/components/sections/Closing'

export default function About() {
  const text = site.about
  usePauseOffscreen()
  useEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  return (
    <PageShell>
      {({ openTalk }) => (
        <>
          <AboutHero text={text.hero} plan={site.closing.plan} />
          <AboutStats stats={text.stats} />
          <AboutStory text={text.story} />
          <PartnersClients text={site.partners} />
          <AboutCompany text={text.company} />
          <Closing text={site.closing} onCta={openTalk} />
        </>
      )}
    </PageShell>
  )
}

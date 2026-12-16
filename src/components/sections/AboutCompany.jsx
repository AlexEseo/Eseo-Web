// AboutCompany: "Legal details" — heading on the left, company details table on the right. Figma About → "Company details".
// The rows are the same "Info row" as on the Legal Notice page; the values must match that page.
// Phone: heading above the table, label above value.
// Props: text — site.about.company from site.json: title, rows [{ label, value }].
import { Reveal } from '@/components/motion/reveal'
import { InfoTable } from '@/components/ui/info-table'
import { SplitRow } from '@/components/ui/split-row'

function AboutCompany({ text }) {
  return (
    <section data-slot="about-company" className="px-5 py-16 md:px-10 md:py-24 lg:px-20">
      <Reveal className="mx-auto max-w-(--container-page)">
        <SplitRow title={text.title} className="gap-6">
          {/* In Figma the first row has no line above it */}
          <InfoTable rows={text.rows} className="border-t-0" />
        </SplitRow>
      </Reveal>
    </section>
  )
}

export { AboutCompany }

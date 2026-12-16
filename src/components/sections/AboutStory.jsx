// AboutStory: "Why ESEO exists" — label and heading on the left, paragraphs on the right. Figma About → "Story".
// Phone: everything in one column.
// Props: text — site.about.story from site.json: label, title, paragraphs.
import { Reveal } from '@/components/motion/reveal'
import { SplitRow } from '@/components/ui/split-row'

function AboutStory({ text }) {
  return (
    <section data-slot="about-story" className="px-5 pb-16 md:px-10 md:pb-24 lg:px-20">
      <Reveal className="mx-auto max-w-(--container-page)">
        <SplitRow label={text.label} title={text.title}>
          <div className="flex flex-col gap-4 text-body-16 text-gray-600">
            {text.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </SplitRow>
      </Reveal>
    </section>
  )
}

export { AboutStory }

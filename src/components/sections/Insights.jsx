// Insights: "Our blog" — heading with a "Read all" button and a slider of blog post cards.
// Figma Home → "Insights · blog slider". Sits after the FAQ and before the closing call to action.
// Desktop: the button is on the right, level with the subtitle. Phone: the button is under the subtitle.
// Bottom padding 144 on tablet and desktop (more air before the closing block, as in Figma).
// "Read all" leads to the blog page (/insights); the cards do nothing until the post pages are built (src/lib/pages.js).
// The slider shows the newest posts (insights.sliderCount) of the one blog list; the blog page shows them all.
// Props: text (site.insights from site.json).
import { Reveal } from '@/components/motion/reveal'
import { LinkButton } from '@/components/ui/link-button'
import { PostSlider } from '@/components/ui/post-slider'
import { SectionHeading } from '@/components/ui/section-heading'
import { pageHref } from '@/lib/page-links'

function Insights({ text }) {
  const allHref = pageHref('/insights')
  return (
    <section data-slot="insights" className="@container px-5 pt-16 pb-16 md:px-10 md:pt-24 md:pb-36 lg:px-20">
      <div className="mx-auto flex max-w-(--container-page) flex-col gap-8 md:gap-12">
        <Reveal className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
          <SectionHeading align="left" title={text.title} description={text.description} />
          <LinkButton href={allHref}>{text.readAll}</LinkButton>
        </Reveal>
        <Reveal>
          <PostSlider
            posts={text.posts.slice(0, text.sliderCount)}
            labels={text}
            more={{ title: text.moreTitle, button: text.readAll }}
            postHref={(post) => pageHref('/insights', post.slug)}
            allHref={allHref}
          />
        </Reveal>
      </div>
    </section>
  )
}

export { Insights }

// PostSlider: slider of blog post cards with a final "More on the blog" tile. Figma "Insights · blog slider" → "Slider".
// Desktop: three cards on screen, blue arrows on the left and right edges at the middle of the photos, dots below.
// Tablet: two cards on screen. Phone: cards 300 wide, swipe to scroll, no arrows, dots below.
// On every screen the strip runs to the screen edges (Figma); the first card starts at the content column.
// The slider itself (scrolling, arrows, dots) is the shared CardSlider — the same one the testimonials use.
// It has a start and an end (no endless loop): the arrows become inactive at the ends.
// It opens on the second card, so the first one peeks in on the left, like the testimonials.
// Props:
//   posts:    list of { slug, title, excerpt, date, author?, cover, coverAlt } (site.json → insights.posts);
//             without an author the small line shows only the date
//   labels:   { previous, next, goTo } — texts for screen readers
//   more:     { title, button } — texts of the last tile ("More on the blog", "Read all")
//   postHref: function (post) → address of the post page; allHref: address of the blog page.
//             While those pages are not built, both give nothing and cards / the button do nothing.
//   className
import { CardSlider } from '@/components/ui/card-slider'
import { LinkButton } from '@/components/ui/link-button'
import { PostCard } from '@/components/ui/post-card'
import { cn } from '@/lib/utils'

function PostSlider({ posts, labels, more, postHref, allHref, className }) {
  return (
    <CardSlider
      labels={labels}
      arrowTone="brand"
      start={1}
      // -mb-2: the dots have a taller invisible click area; this keeps the visible gaps as in Figma
      className={cn('-mb-2 gap-6 md:gap-10', className)}
      trackClassName="-mx-5 scroll-px-5 gap-3 px-5 md:-mx-10 md:scroll-px-10 md:gap-5 md:px-10 lg:-mx-bleed lg:scroll-px-bleed lg:px-bleed"
      slideClassName="w-post-card-sm md:w-slide-half lg:w-slide-third"
      // top-19: the arrows (48 tall) sit at the middle of the 200-tall cover photo
      arrowClassName="top-19"
    >
      {posts.map((post) => (
        <PostCard
          key={post.slug}
          cover={post.cover}
          coverAlt={post.coverAlt}
          title={post.title}
          excerpt={post.excerpt}
          meta={post.author ? `${post.date} · ${post.author}` : post.date}
          href={postHref?.(post)}
          className="w-full"
        />
      ))}
      <div key="more" className="flex w-full flex-col items-center justify-center gap-4 rounded-16 bg-gray-50 p-6 text-center">
        <p className="text-header-20 font-bold text-gray-900">{more.title}</p>
        <LinkButton variant="secondary" href={allHref}>
          {more.button}
        </LinkButton>
      </div>
    </CardSlider>
  )
}

export { PostSlider }

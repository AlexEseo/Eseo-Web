// BlogCard: a post card at the top of the blog page. Figma "Blog · index" → "Post card / featured" and "Post card".
// Two looks:
//   featured: the newest post (tablet: title 24, excerpt 16 — not drawn in Figma). Desktop: big photo (fills the height next to the two side cards), title 32,
//             excerpt 16, date 14. Tablet: full width, photo in the Figma shape 740×462. Phone: photo 200 tall,
//             title 20, excerpt 14, date 12 (Figma mobile).
//   default:  the side cards. Photo 200 tall, title 20, date 12, no excerpt (Figma).
// Props: post ({ title, excerpt, date, cover, coverAlt } from site.json → insights.posts),
//        featured (true for the big card), href (address of the post; without it the card is plain content
//        until the post pages are built — the title turns blue on hover only when it is a link, as in PostCard),
//        className.
import { cn } from '@/lib/utils'

function BlogCard({ post, featured = false, href, className }) {
  const Body = href ? 'a' : 'div'
  return (
    <article data-slot="blog-card" className={cn('flex', className)}>
      <Body
        href={href}
        className={cn(
          'group flex w-full flex-col gap-4',
          featured && 'lg:gap-6',
          href && 'rounded-16 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600',
        )}
      >
        <img
          src={post.cover}
          alt={post.coverAlt}
          // the first photo is the biggest thing on screen when the page opens: load it first
          loading={featured ? 'eager' : 'lazy'}
          fetchPriority={featured ? 'high' : undefined}
          decoding="async"
          className={cn(
            'h-post-cover w-full shrink-0 rounded-16 bg-gray-100 object-cover',
            // desktop: the photo takes whatever height the two side cards leave (h-0 + flex-1), as in Figma
            featured && 'md:aspect-post-featured md:h-auto lg:aspect-auto lg:h-0 lg:flex-1',
          )}
        />
        <div className={cn('flex flex-col gap-2', featured && 'lg:gap-3')}>
          <h2
            className={cn(
              'text-header-20 font-semibold text-gray-900',
              featured && 'md:text-header-24 lg:text-header-32',
              href && 'transition-colors duration-(--duration-fast) ease-(--ease-standard) group-hover:text-brand-600',
            )}
          >
            {post.title}
          </h2>
          {featured && <p className="text-body-14 text-gray-600 md:text-body-16">{post.excerpt}</p>}
        </div>
        <p className={cn('text-body-12 text-gray-500', featured && 'lg:text-body-14')}>{post.date}</p>
      </Body>
    </article>
  )
}

export { BlogCard }

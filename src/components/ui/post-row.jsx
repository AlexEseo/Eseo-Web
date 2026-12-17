// PostRow: one post in the "More articles" list on the blog page. Figma "Post card / row" and "Post card / row / mobile".
// Tablet and desktop: small photo 176×112, title 20 with the excerpt under it, the date on the right (200 wide on desktop; on tablets only as wide as the date, so the title has room).
// Phone: photo 104×80, title 16 with the date under it, no excerpt (Figma mobile).
// A thin line under every row; the list draws the line above the first row.
// Props: post ({ title, excerpt, date, cover, coverAlt } from site.json → insights.posts),
//        href (address of the post; without it the row is plain content until the post pages are built), className.
import { cn } from '@/lib/utils'

function PostRow({ post, href, className }) {
  const Body = href ? 'a' : 'div'
  return (
    <li data-slot="post-row" className={cn('border-b border-gray-200', className)}>
      <Body
        href={href}
        className={cn(
          'group flex items-center gap-4 py-4 md:gap-8 md:py-6',
          href && 'outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600',
        )}
      >
        <img
          src={post.cover}
          alt={post.coverAlt}
          loading="lazy"
          decoding="async"
          className="h-post-thumb-h w-post-thumb shrink-0 rounded-8 bg-gray-100 object-cover md:h-post-thumb-h-md md:w-post-thumb-md"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:gap-8">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3
              className={cn(
                'text-body-16 font-semibold text-gray-900 md:text-header-20',
                href && 'transition-colors duration-(--duration-fast) ease-(--ease-standard) group-hover:text-brand-600',
              )}
            >
              {post.title}
            </h3>
            <p className="hidden text-body-14 text-gray-600 md:block">{post.excerpt}</p>
          </div>
          <p className="text-body-12 text-gray-500 md:shrink-0 md:text-right lg:w-post-date">{post.date}</p>
        </div>
      </Body>
    </li>
  )
}

export { PostRow }

// PostCard: blog post card. Figma "Post card": cover photo, title, excerpt and a small "date · author" line.
// Props (same names as the Figma component properties, texts come from site.json):
//   cover:    path of the cover photo (without it a light grey block is shown, as in Figma)
//   coverAlt: short description of the photo for screen readers
//   title, excerpt
//   meta:     the small line under the text, "16 Dec 2026 · Daniel Reed"
//   href:     address of the post. With it the whole card is a link (the title turns blue on hover — added, not in Figma).
//             Without it the card is plain content (the post page is not built yet).
//   className
import { cn } from '@/lib/utils'

function PostCard({ cover, coverAlt = '', title, excerpt, meta, href, className }) {
  const Body = href ? 'a' : 'div'
  return (
    <article data-slot="post-card" className={cn('flex', className)}>
      <Body
        href={href}
        className={cn(
          'group flex w-full flex-col gap-5',
          href && 'rounded-16 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600',
        )}
      >
        {cover ? (
          <img src={cover} alt={coverAlt} loading="lazy" decoding="async" className="h-post-cover w-full shrink-0 rounded-16 bg-gray-100 object-cover" />
        ) : (
          <div className="h-post-cover w-full shrink-0 rounded-16 bg-gray-100" />
        )}
        <div className="flex flex-col gap-2">
          <h3
            className={cn(
              'text-header-20 font-semibold text-gray-900',
              href && 'transition-colors duration-(--duration-fast) ease-(--ease-standard) group-hover:text-brand-600',
            )}
          >
            {title}
          </h3>
          <p className="text-body-14 text-gray-600">{excerpt}</p>
        </div>
        <p className="text-body-12 text-gray-500">{meta}</p>
      </Body>
    </article>
  )
}

export { PostCard }

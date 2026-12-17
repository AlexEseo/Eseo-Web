// ArticleSources: the list of sources at the end of a blog article. Figma "Article / Sources".
// A thin line above, the title "Sources" and blue links with an arrow; they open in a new tab.
// Props: title ("Sources", site.json → article.sources), items (list of { label, href } from the article file), className.
import { Link } from '@/components/ui/link'
import { cn } from '@/lib/utils'

function ArticleSources({ title, items, className }) {
  return (
    <section data-slot="article-sources" className={cn('flex flex-col gap-4 border-t border-gray-200 pt-8', className)}>
      <h2 className="text-body-14 font-semibold text-gray-900">{title}</h2>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.href}>
            {/* inline: on phones a long title wraps and the arrow stays right after its last word */}
            <Link href={item.href} target="_blank" rel="noopener noreferrer" className="inline [&>svg]:ml-1 [&>svg]:inline [&>svg]:align-text-bottom">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { ArticleSources }

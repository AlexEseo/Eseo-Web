// ArticleTakeaways: the grey "Key takeaways" box at the top of a blog article. Figma "Article / Key takeaways".
// Grey background, radius 16, a small grey label and a bulleted list (18, grey).
// Props: label ("Key takeaways", site.json → article.takeaways), items (list of sentences from the article file), className.
import { cn } from '@/lib/utils'

function ArticleTakeaways({ label, items, className }) {
  return (
    <aside data-slot="article-takeaways" className={cn('flex flex-col gap-3 rounded-16 bg-gray-50 px-5 pt-5 pb-6 md:px-7 md:pt-6 md:pb-7', className)}>
      <p className="text-label-12 font-semibold text-gray-500">{label}</p>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-article-18 text-gray-600 marker:text-gray-600">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  )
}

export { ArticleTakeaways }

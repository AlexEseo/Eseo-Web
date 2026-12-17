// ArticleQuote: a highlighted sentence inside a blog article (pull quote). Figma "Article / Quote".
// A thin blue line on the left, the text in dark medium 22.
// Props: text, className.
import { cn } from '@/lib/utils'

function ArticleQuote({ text, className }) {
  return (
    <blockquote data-slot="article-quote" className={cn('border-l-2 border-brand-600 py-1 pl-6', className)}>
      <p className="text-article-22 font-medium text-gray-900">{text}</p>
    </blockquote>
  )
}

export { ArticleQuote }

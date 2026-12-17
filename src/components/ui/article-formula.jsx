// ArticleFormula: a formula in a light blue box inside a blog article. Figma "Article / Formula".
// The formula in dark semibold 18; an optional worked example under it in small grey text.
// Props: text (the formula), note (optional example line), className.
import { cn } from '@/lib/utils'

function ArticleFormula({ text, note, className }) {
  return (
    <div data-slot="article-formula" className={cn('flex flex-col gap-1 rounded-16 bg-brand-50 px-5 py-4 md:px-6 md:py-5', className)}>
      <p className="text-article-18 font-semibold text-gray-900">{text}</p>
      {note && <p className="text-body-14 text-gray-600">{note}</p>}
    </div>
  )
}

export { ArticleFormula }

// ArticleTable: a comparison table inside a blog article. Figma "Article / Table".
// Rounded frame with a thin grey border; the top row on a grey background in small semibold text;
// thin lines between rows; the first column in dark text, the others in grey.
// Phones: a table with three or four columns keeps a readable width and scrolls sideways; the next column
// peeks in at the edge, so it is clear there is more (min-w-article-table-3 / -4).
// Props: head (list of column titles; the first may be empty), rows (list of rows, each a list of cells), className.
import { cn } from '@/lib/utils'

function ArticleTable({ head, rows, className }) {
  const minWidth = { 3: 'min-w-article-table-3', 4: 'min-w-article-table-4' }[Math.min(head.length, 4)]
  return (
    <div data-slot="article-table" className={cn('overflow-x-auto rounded-16 border border-gray-200', className)}>
      <table className={cn('w-full border-collapse text-left', minWidth && `${minWidth} md:min-w-0`)}>
        <thead className="bg-gray-50">
          <tr>
            {head.map((cell, i) => (
              <th key={i} scope="col" className="px-4 py-3 align-top text-body-14 font-semibold text-gray-900">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join('|')} className="border-t border-gray-200">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 align-top text-body-16 font-normal text-gray-900">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 align-top text-body-16 text-gray-600">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { ArticleTable }

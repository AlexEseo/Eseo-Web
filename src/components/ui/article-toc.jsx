// ArticleToc: "In this article" — the list of an article's sections on the left (desktop only). Figma "Article / TOC".
// A thin grey line runs down the left of the list; the section being read is blue and semibold, with a blue line.
// It stays in view while reading (sticky, just under the header) and follows the scroll: the highlighted
// item is the last section whose title has passed the upper third of the screen. A click jumps to that section.
// Props: label ("In this article", site.json → article.toc), items (list of { id, title }), className.
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

function ArticleToc({ label, items, className }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight / 3
      let current = items[0]?.id
      for (const item of items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= line) current = item.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [items])

  return (
    <nav data-slot="article-toc" aria-label={label} className={cn('flex flex-col gap-4', className)}>
      <p className="text-label-12 font-semibold text-gray-500">{label}</p>
      <ul className="flex flex-col border-l border-gray-200">
        {items.map((item) => {
          const on = item.id === active
          return (
            <li key={item.id} className="-ml-px">
              <a
                href={`#${item.id}`}
                aria-current={on ? 'location' : undefined}
                onClick={() => setActive(item.id)}
                className={cn(
                  'block border-l-2 py-2 pl-4 text-body-14 outline-none transition-colors duration-(--duration-fast) ease-(--ease-standard) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600',
                  on ? 'border-brand-600 font-semibold text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-900',
                )}
              >
                {item.title}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { ArticleToc }

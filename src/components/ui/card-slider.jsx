// CardSlider: the shared slider of the site — a row of cards that scrolls sideways, with round arrows and dots.
// Used by CaseSlider (testimonials, endless loop) and PostSlider (blog posts, has a start and an end).
// Built with plain CSS scrolling and snapping, no extra library. Cards stretch to the tallest one.
// Under "reduce motion" the jump between cards is instant instead of a smooth scroll.
//
// Two modes:
//   loop (endless): the strip is rendered three times; when scrolling stops outside the middle copy,
//     it jumps by one copy without animation, so the same cards stay on screen and you can keep going either way.
//     The copies are hidden from screen readers and keyboard. Arrows never become inactive. One dot per card.
//   not loop (default): the strip has a start and an end. The arrows become inactive at the ends.
//     One dot per stop: 7 cards with 3 on screen give 5 dots, 7 cards with 1 on screen give 7 dots.
//
// Props:
//   children:        the cards, one child per slide (each needs a "key")
//   labels:          { previous, next, goTo } — texts for screen readers (from site.json)
//   loop:            true = endless loop
//   start:           not loop: the card the strip opens on (0 = first). 1 opens on the second card, so the first
//                    one peeks in on the left, like the testimonials (the left arrow can bring it back)
//   arrowTone:       "default" | "brand" — chevron colour of the arrows (see SliderArrow)
//   trackClassName:  gap between cards, how far the strip runs into the section side padding, edge fade
//   slideClassName:  width of one slide
//   arrowClassName:  vertical position of the arrows
//   className
import { Children, useCallback, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { SliderArrow } from '@/components/ui/slider-arrow'
import { cn } from '@/lib/utils'

const LOOP_COPIES = [0, 1, 2] // middle copy (1) is the real one, the other two let the loop continue
const SINGLE_COPY = [1]

function CardSlider({ children, labels, loop = false, start = 0, arrowTone = 'default', trackClassName, slideClassName, arrowClassName, className }) {
  const slides = Children.toArray(children)
  const count = slides.length
  const scroller = useRef(null)
  const settle = useRef(null)
  const goal = useRef(null) // not loop: the stop the arrows are heading to, so quick clicks add up
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [stops, setStops] = useState(count) // how many dots: in a loop one per card, otherwise one per stop

  // Distance from one card to the next (card width + gap), measured from the page.
  const step = useCallback(() => {
    const cards = scroller.current?.children
    if (!cards || cards.length < 2) return 1
    return cards[1].offsetLeft - cards[0].offsetLeft
  }, [])

  // Card number under the left edge (in a loop: counted across all three copies).
  const position = useCallback(() => Math.round((scroller.current?.scrollLeft ?? 0) / step()), [step])

  // Loop: after scrolling stops, move back into the middle copy without animation.
  const recenter = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const card = ((position() % count) + count) % count
    el.scrollTo({ left: (count + card) * step(), behavior: 'auto' })
  }, [count, position, step])

  // Not loop: count the stops and find the current one. The last stop is "scrolled to the very end".
  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const end = el.scrollWidth - el.clientWidth
    const full = Math.floor((end + 1) / step())
    const total = full + 1 + (end - full * step() > 1 ? 1 : 0)
    setStops(total)
    setIndex(el.scrollLeft >= end - 1 ? total - 1 : Math.min(position(), total - 1))
  }, [position, step])

  const onScroll = () => {
    clearTimeout(settle.current)
    if (loop) {
      setIndex(((position() % count) + count) % count)
      settle.current = setTimeout(recenter, 150)
    } else {
      measure()
      settle.current = setTimeout(() => (goal.current = null), 150)
    }
  }

  useLayoutEffect(() => {
    const sync = loop ? recenter : measure
    // Open on the "start" card, without animation (only when the page opens; resizing keeps the current place).
    if (!loop && start && scroller.current) scroller.current.scrollLeft = start * step()
    sync()
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('resize', sync)
      clearTimeout(settle.current)
    }
  }, [loop, recenter, measure])

  const scrollToCard = (card) => {
    const el = scroller.current
    if (!el) return
    clearTimeout(settle.current)
    let left = card * step()
    if (!loop) {
      goal.current = Math.min(Math.max(card, 0), stops - 1)
      left = Math.min(goal.current * step(), el.scrollWidth - el.clientWidth)
    }
    el.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' })
  }

  const move = (cards) => scrollToCard((loop ? position() : (goal.current ?? index)) + cards)

  const goTo = (i) => {
    if (!loop) return scrollToCard(i)
    // Dots take the shortest way round the loop.
    let delta = i - index
    if (delta > count / 2) delta -= count
    if (delta < -count / 2) delta += count
    move(delta)
  }

  return (
    <div data-slot="card-slider" className={cn('flex flex-col', className)}>
      <div className="relative">
        <ul
          ref={scroller}
          onScroll={onScroll}
          className={cn('flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', trackClassName)}
        >
          {(loop ? LOOP_COPIES : SINGLE_COPY).flatMap((copy) =>
            slides.map((slide) => (
              <li
                key={`${copy}-${slide.key}`}
                aria-hidden={copy !== 1 || undefined}
                inert={copy !== 1 || undefined}
                className={cn('flex shrink-0 snap-start', slideClassName)}
              >
                {slide}
              </li>
            )),
          )}
        </ul>
        <SliderArrow
          direction="prev"
          tone={arrowTone}
          aria-label={labels.previous}
          disabled={!loop && index === 0}
          onClick={() => move(-1)}
          className={cn('absolute -left-6 hidden md:flex', arrowClassName)}
        />
        <SliderArrow
          direction="next"
          tone={arrowTone}
          aria-label={labels.next}
          disabled={!loop && index >= stops - 1}
          onClick={() => move(1)}
          className={cn('absolute -right-6 hidden md:flex', arrowClassName)}
        />
      </div>
      <div className="flex justify-center gap-1.5">
        {Array.from({ length: stops }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${labels.goTo} ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className="group cursor-pointer rounded-full py-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600"
          >
            <span
              className={cn(
                'block h-1.5 rounded-full transition-[width,background-color] duration-(--duration-base) ease-(--ease-standard) motion-reduce:transition-none',
                i === index ? 'w-dot-active bg-brand-600' : 'w-1.5 bg-gray-300 group-hover:bg-gray-400',
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export { CardSlider }

// ScaleBox: shows a picture built at its Figma size and shrinks or grows it as one piece to fit the available width,
// like "Scale" in Figma. Everything inside keeps its place and proportions (texts and cards scale together).
// Used for illustrations assembled from real components (About hero illustration).
// Block with fixed proportions on purpose: the parts inside are placed by Figma coordinates.
// Props:
//   frame:    [width, height] of the Figma frame
//   maxScale: the picture never grows more than this (1 = never bigger than in Figma). On wider boxes it stays
//             centred and the box keeps its background at the sides.
//   className (for the outer box: background, rounded corners), children (the picture, at Figma size)
import { useLayoutEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const rem = (v) => `${v / 16}rem`

function ScaleBox({ frame, maxScale = 1, className, children, ...props }) {
  const [fw, fh] = frame
  const box = useRef(null)
  const stage = useRef(null)

  // Scale = box width ÷ picture width, measured before the first paint and again whenever the box changes size.
  useLayoutEffect(() => {
    const update = () => box.current.style.setProperty('--scale', Math.min(maxScale, box.current.clientWidth / stage.current.offsetWidth))
    update()
    const watcher = new ResizeObserver(update)
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [maxScale])

  return (
    <div
      ref={box}
      data-slot="scale-box"
      className={cn('relative w-full overflow-hidden', className)}
      style={{ height: `calc(${rem(fh)} * var(--scale, 1))` }}
      {...props}
    >
      <div
        ref={stage}
        className="absolute top-0 left-1/2 origin-top"
        style={{ width: rem(fw), height: rem(fh), transform: 'translateX(-50%) scale(var(--scale, 1))' }}
      >
        {children}
      </div>
    </div>
  )
}

export { ScaleBox }

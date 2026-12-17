// ScaleBox: shows a picture built at its Figma size and shrinks or grows it as one piece to fit the available width,
// like "Scale" in Figma. Everything inside keeps its place and proportions (texts and cards scale together).
// Used for illustrations assembled from real components (About hero illustration).
// Block with fixed proportions on purpose: the parts inside are placed by Figma coordinates.
// The scale is worked out by the browser's styles alone (no code), so the picture has the right size
// from the very first moment, also in the ready-made HTML of the page.
// Props:
//   frame:    [width, height] of the Figma frame
//   maxScale: the picture never grows more than this (1 = never bigger than in Figma). On wider boxes it stays
//             centred and the box keeps its background at the sides.
//   className (for the outer box: background, rounded corners), children (the picture, at Figma size)
import { cn } from '@/lib/utils'

const rem = (v) => `${v / 16}rem`

function ScaleBox({ frame, maxScale = 1, className, children, ...props }) {
  const [fw, fh] = frame
  // Scale = box width ÷ picture width. "100cqw" is the width of the outer box; CSS cannot divide one length
  // by another directly, so the ratio is taken through an angle: tan(atan2(a, b)) = a ÷ b.
  const scale = `min(${maxScale}, tan(atan2(100cqw, ${rem(fw)})))`

  return (
    <div data-slot="scale-box" className={cn('@container w-full overflow-hidden', className)} {...props}>
      <div className="relative" style={{ height: `calc(${rem(fh)} * ${scale})` }}>
        <div
          className="absolute top-0 left-1/2 origin-top"
          style={{ width: rem(fw), height: rem(fh), transform: `translateX(-50%) scale(${scale})` }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export { ScaleBox }

// SliderArrow: round white button with a chevron, used on the left and right edges of a slider.
// Figma "Slider arrow" (Direction=Prev / Next).
// Props:
//   direction: "prev" | "next" (default)
//   tone:      "default" — dark chevron (testimonials) | "brand" — blue chevron brand/600 (blog slider)
//   disabled, onClick, aria-label and other normal button attributes, className.
// Hover and keyboard focus are added here; disabled makes the chevron pale.
import IconChevronDown20 from '@/components/icons/IconChevronDown20'
import { cn } from '@/lib/utils'

function SliderArrow({ direction = 'next', tone = 'default', className, ...props }) {
  return (
    <button
      type="button"
      data-slot="slider-arrow"
      className={cn(
        'flex size-12 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-gray-0 shadow-slider-arrow outline-none transition-colors duration-(--duration-fast) ease-(--ease-standard)',
        tone === 'brand' ? 'text-brand-600' : 'text-gray-900',
        'hover:border-gray-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-brand-600',
        'disabled:cursor-not-allowed disabled:text-gray-300 disabled:hover:border-gray-200',
        className,
      )}
      {...props}
    >
      <IconChevronDown20 className={direction === 'next' ? '-rotate-90' : 'rotate-90'} />
    </button>
  )
}

export { SliderArrow }

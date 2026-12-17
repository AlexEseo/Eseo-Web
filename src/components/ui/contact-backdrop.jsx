// ContactBackdrop: decor behind the Contact page (desktop only) — the same layered look as the Home page:
// soft blue gradient circles (Closing) at the back and two glass orbs (Hero) in front.
// Every circle floats slowly on its own (as on Home). On top of that, a light parallax: when the mouse moves,
// the layers shift a little in the same direction — the glass orbs (closer) more, the soft circles (further) less.
// With "less motion" in the system nothing moves. On touch screens there is no parallax (no mouse), floating stays.
// Decorative block with fixed proportions (like Closing): places and sizes are in % of a 720 × 828 frame —
// the right half of the Figma "Contacts" desktop frame under the header.
// Props: className (to place it).
import { useEffect } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'
import { GlassOrb } from '@/components/ui/glass-orb'

const FRAME = [720, 828]
const pct = (v, total) => `${(v / total) * 100}%`

// Soft circles: [token, left, top, size] in frame pixels; depth = how strongly the layer follows the mouse.
const circles = [
  ['--gradient-closing-medium', -29, -100, 544, 0.35],
  ['--gradient-closing-large', 317, 314, 480, 0.5],
  ['--gradient-closing-small', 576, 66, 144, 0.6],
]
// Glass orbs: [size, left, top, depth]
const orbs = [
  ['s', -86, 200, 1],
  ['l', 518, 546, 0.9],
]

// One layer: moves with the mouse by its depth; the floating motion sits on the element inside.
function Layer({ mx, my, depth, style, children }) {
  const x = useTransform(mx, (v) => `calc(var(--motion-parallax-distance) * ${v * depth})`)
  const y = useTransform(my, (v) => `calc(var(--motion-parallax-distance) * ${v * depth})`)
  return (
    <m.div className="absolute" style={{ ...style, x, y }}>
      {children}
    </m.div>
  )
}

function ContactBackdrop({ className }) {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  // a soft spring, so the layers glide after the mouse instead of jumping
  const mx = useSpring(rawX, { stiffness: 40, damping: 18 })
  const my = useSpring(rawY, { stiffness: 40, damping: 18 })

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    // mouse position from −1 (left/top edge) to 1 (right/bottom edge)
    const move = (e) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [reduce, rawX, rawY])

  return (
    <div aria-hidden="true" data-slot="contact-backdrop" className={cn('pointer-events-none absolute', className)}>
      {circles.map(([token, x, y, size, depth], i) => (
        <Layer key={token} mx={mx} my={my} depth={depth} style={{ left: pct(x, FRAME[0]), top: pct(y, FRAME[1]), width: pct(size, FRAME[0]) }}>
          <span
            className="block aspect-square w-full animate-float rounded-full [--motion-float-distance:var(--motion-float-distance-large)] [animation-duration:var(--duration-float-slow)] motion-reduce:animate-none"
            // each circle starts at a different point of the cycle, so they drift independently
            style={{ backgroundImage: `var(${token})`, animationDelay: `calc(var(--duration-float-slow) * ${-i / 3})` }}
          />
        </Layer>
      ))}
      {orbs.map(([size, x, y, depth], i) => (
        <Layer key={size} mx={mx} my={my} depth={depth} style={{ left: pct(x, FRAME[0]), top: pct(y, FRAME[1]) }}>
          <span className={cn('block animate-float motion-reduce:animate-none', i && '[animation-delay:var(--duration-float-offset)]')}>
            <GlassOrb size={size} />
          </span>
        </Layer>
      ))}
    </div>
  )
}

export { ContactBackdrop }

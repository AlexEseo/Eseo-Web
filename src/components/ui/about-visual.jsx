// AboutVisual: the illustration on the About page. Figma About → "Visual · How we work (UI)" (desktop 1120×440, phone 350×406).
// A soft brand-blue card with blurred blobs and real interface pieces on it: the Growth plan card (desktop only),
// three channel chips, a small "Shared scorecard" card with bars and a "First six weeks" card with three steps.
// Built from components and tokens, not a picture file. Block with fixed proportions on purpose: every part sits at
// its Figma coordinates and the whole picture scales with the screen (ScaleBox).
// Props:
//   text: site.json → about.hero.visual: alt (for screen readers), stepsTitle, steps, scoreLabel, scoreValue
//   plan: rows of the Growth plan card (site.json → closing.plan)
import logoGoogleAds from '@/assets/icons/google-ads.svg'
import logoMeta from '@/assets/icons/meta.svg'
import logoTiktok from '@/assets/icons/tiktok.svg'
import { ChannelChip } from '@/components/ui/channel-chip'
import { GradientScene } from '@/components/ui/gradient-scene'
import { GrowthPlan } from '@/components/ui/growth-plan'
import { ScaleBox } from '@/components/ui/scale-box'
import { aboutSceneDesktop, aboutSceneMobile } from '@/lib/gradients'
import { cn } from '@/lib/utils'

const logos = { 'google-ads': logoGoogleAds, meta: logoMeta, tiktok: logoTiktok }
const rem = (v) => `${v / 16}rem`
const at = ([x, y]) => ({ left: rem(x), top: rem(y) })

// Geometry from Figma, in Figma pixels: where each part sits inside the frame, and its size.
// compact: the smaller card padding and dots of the phone version. chipsOnTop: on the phone the chips lie over the cards.
const layouts = {
  desktop: {
    scene: aboutSceneDesktop,
    chip: 72,
    chips: { 'google-ads': [184, 125], meta: [474, 324], tiktok: [751, 58] },
    steps: { at: [98, 258], w: 324 },
    plan: { at: [310.5, 44], w: 400 },
    score: { at: [734.5, 164], barW: 24, bars: [32, 48, 40, 64, 56, 80] },
  },
  mobile: {
    scene: aboutSceneMobile,
    maxScale: 1.3,
    compact: true,
    chipsOnTop: true,
    chip: 56,
    chips: { 'google-ads': [65, 308], tiktok: [242, 101], meta: [25, 203] },
    steps: { at: [74, 210], w: 264 },
    score: { at: [41, 46], barW: 16, bars: [20, 32, 28, 40, 36, 52] },
  },
}

// Dots of the three steps: the first one is the current step.
const stepDots = ['bg-brand-600', 'bg-brand-200', 'bg-brand-100']

const card = 'absolute flex flex-col rounded-16 bg-gray-0 shadow-card'
const caption = 'text-body-12 font-medium whitespace-nowrap text-gray-500'

function Picture({ kind, text, plan, className }) {
  const g = layouts[kind]
  const pad = g.compact ? 'gap-3 p-4' : 'gap-4 p-6'

  const chips = Object.entries(g.chips).map(([name, place]) => (
    <ChannelChip key={name} className="absolute" style={{ ...at(place), width: rem(g.chip), height: rem(g.chip) }}>
      <img src={logos[name]} alt="" width="36" height="36" />
    </ChannelChip>
  ))

  return (
    <ScaleBox frame={g.scene.frame} maxScale={g.maxScale} role="img" aria-label={text.alt} className={cn('rounded-24 bg-brand-50', className)}>
      <GradientScene scene={g.scene} className="inset-0" />
      {!g.chipsOnTop && chips}

      {/* Card "First six weeks" */}
      <div className={cn(card, pad)} style={{ ...at(g.steps.at), width: rem(g.steps.w) }}>
        <p className={caption}>{text.stepsTitle}</p>
        <ul className="flex items-start justify-between">
          {text.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-2 text-body-14 font-semibold whitespace-nowrap text-gray-900">
              <span className={cn('shrink-0 rounded-full', g.compact ? 'size-3' : 'size-4', stepDots[i])} />
              {step}
            </li>
          ))}
        </ul>
      </div>

      {/* Growth plan card (desktop picture only) */}
      {g.plan && (
        <div className="absolute" style={{ ...at(g.plan.at), width: rem(g.plan.w) }}>
          <GrowthPlan rows={plan} />
        </div>
      )}

      {/* Card "Shared scorecard": a number and six bars, the last one highlighted */}
      <div className={cn(card, pad)} style={at(g.score.at)}>
        <div className="flex flex-col gap-1">
          <p className={caption}>{text.scoreLabel}</p>
          <p className="text-mockup-22 font-semibold text-gray-900">{text.scoreValue}</p>
        </div>
        <div className="flex items-end gap-2">
          {g.score.bars.map((h, i, all) => (
            <span
              key={i}
              className={cn('rounded-4', i === all.length - 1 ? 'bg-brand-600' : 'bg-brand-200')}
              style={{ width: rem(g.score.barW), height: rem(h) }}
            />
          ))}
        </div>
      </div>

      {g.chipsOnTop && chips}
    </ScaleBox>
  )
}

function AboutVisual({ text, plan, className }) {
  return (
    <div data-slot="about-visual" className={className}>
      <Picture kind="mobile" text={text} plan={plan} className="md:hidden" />
      <Picture kind="desktop" text={text} plan={plan} className="hidden md:block" />
    </div>
  )
}

export { AboutVisual }

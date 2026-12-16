// SectionHeading: big heading of a home page section, optionally with a small label above and a line of text below.
// Figma "Section heading" (Align=Center / Left).
// Props: label, title, description (texts from site.json), align "center" (default) | "left", className.
//   page: true makes it the main heading of a page (About): an <h1>, 40 on phones → 48 on desktop,
//         and the text below stays 16 on phones (Figma About → "About hero").
// Line breaks in the title ("\n") are kept on wide screens.
import { SectionLabel } from '@/components/ui/section-label'
import { cn } from '@/lib/utils'

function SectionHeading({ label, title, description, align = 'center', page = false, className }) {
  const Title = page ? 'h1' : 'h2'
  return (
    <div
      data-slot="section-heading"
      className={cn('flex flex-col gap-4 md:gap-5', align === 'center' ? 'items-center text-center' : 'items-start text-left', className)}
    >
      {label && <SectionLabel>{label}</SectionLabel>}
      <Title
        className={cn(
          'font-semibold md:whitespace-pre-line',
          page ? 'text-display-48-page text-gray-900' : 'text-display-48 text-gray-950',
          align === 'left' && 'max-w-(--container-heading)',
        )}
      >
        {title}
      </Title>
      {description && (
        <p className={cn('max-w-(--container-hero-sub) text-gray-600', page ? 'text-body-16' : 'text-body-14 md:text-body-16')}>{description}</p>
      )}
    </div>
  )
}

export { SectionHeading }

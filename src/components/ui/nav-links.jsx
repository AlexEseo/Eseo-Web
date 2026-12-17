// NavLinks: the site menu — Case studies, About, Insights, Contact. Figma layer "Nav" in Header and Footer.
// Props:
//   links:   [{ label, href }] — from site.json → nav (PageShell passes only the pages that exist)
//   current: address of the open page; its link turns blue (brand/600), as in the Figma header
//            (also on the pages under it: /insights/<article> highlights Insights)
//   variant: "row"  — links in a line, typo/label/14 - medium (header and desktop footer)
//            "list" — links in a column, typo/body/14 - regular (phone footer)
// Shows nothing when there are no links. Hover (darker text) and keyboard focus are added; Figma has one state.
import { cn } from '@/lib/utils'

const variants = {
  row: 'flex-row items-center gap-5 text-label-14-medium font-medium whitespace-nowrap lg:gap-8',
  list: 'flex-col items-start gap-3 text-body-14',
}

function NavLinks({ links = [], current, variant = 'row', className, ...props }) {
  if (!links.length) return null
  return (
    <nav data-slot="nav-links" className={cn('flex text-gray-600', variants[variant], className)} {...props}>
      {links.map((link) => {
        // a page inside a section counts too: an article (/insights/...) lights up "Insights" (Figma article frames)
        const active = link.href === current || (link.href !== '/' && current?.startsWith(`${link.href}/`))
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.href === current ? 'page' : active ? 'true' : undefined}
            className={cn(
              'rounded-4 outline-none transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-brand-600',
              active && 'text-brand-600 hover:text-brand-700',
            )}
          >
            {link.label}
          </a>
        )
      })}
    </nav>
  )
}

export { NavLinks }

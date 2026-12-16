// LinkButton: a Button that leads to another page (for example "Read all" → the blog).
// Looks exactly like Button. Without "href" (the page is not built yet) it keeps the look but does nothing:
// no hover, no click, skipped by the keyboard.
// Props: href, variant, size (same as Button), className, children.
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function LinkButton({ href, className, children, ...props }) {
  return (
    <Button asChild className={cn(!href && 'pointer-events-none', className)} {...props}>
      {href ? <a href={href}>{children}</a> : <span>{children}</span>}
    </Button>
  )
}

export { LinkButton }

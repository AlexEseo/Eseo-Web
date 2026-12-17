// Success: the "Request received" page (/success), shown after the call request form on /contact is sent.
// Figma page "Success" (desktop and mobile): the same grey screen as the 404 page with a huge pale "OK" (StatusScreen),
// one button back to the homepage and the email. No footer, as in Figma. Texts: site.json → success.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { StatusScreen } from '@/components/sections/StatusScreen'
import { Button } from '@/components/ui/button'
import { linkEmails } from '@/lib/link-emails'

export default function Success() {
  const text = site.success
  useEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  return (
    <PageShell footer={false}>
      {() => (
        <StatusScreen
          code={text.code}
          label={text.label}
          title={text.title}
          body={text.body}
          footnote={
            <>
              {text.writePrefix} {linkEmails(site.footer.email)}
            </>
          }
        >
          <Button asChild variant="primary" size="l" className="h-button-white w-full md:h-button-l md:w-auto">
            <a href="/">{text.home}</a>
          </Button>
        </StatusScreen>
      )}
    </PageShell>
  )
}

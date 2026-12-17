// NotFound: the 404 page. Figma page "404" (Error (404), desktop and mobile).
// Grey page with a huge pale "404" behind the message (StatusScreen), two buttons (home / open the "Let's talk" form)
// and the email. No footer, as in Figma. Texts: site.json → notFound.
import { useEffect } from 'react'
import site from '@/content/site.json'
import { PageShell } from '@/components/layout/page-shell'
import { StatusScreen } from '@/components/sections/StatusScreen'
import { Button } from '@/components/ui/button'
import { linkEmails } from '@/lib/link-emails'

export default function NotFound() {
  const text = site.notFound
  useEffect(() => {
    document.title = text.metaTitle
  }, [text.metaTitle])

  return (
    <PageShell footer={false}>
      {({ openTalk }) => (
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
          <Button variant="white" className="w-full md:w-auto" onClick={openTalk}>
            {text.contact}
          </Button>
        </StatusScreen>
      )}
    </PageShell>
  )
}

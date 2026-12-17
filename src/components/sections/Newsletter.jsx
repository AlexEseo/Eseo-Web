// Newsletter: "Get new articles by email" — the grey card with an email field under every blog article.
// Figma "Newsletter" (in the article frames). Desktop: text on the left, the form on the right.
// Phone and tablet (not drawn in Figma): text above the form; on phones the button goes under the field.
// The email is checked the same way as in the other forms (src/lib/form-checks.js, messages in site.json → form.fields.email).
// Sending: to Web3Forms (site.json → form.endpoint + accessKey), which emails the address to info@eseoads.com
// with the subject from article.newsletter.emailSubject. There is no mailing service behind it yet:
// the subscribers arrive as emails. After sending, a thank-you line replaces the form (text not in Figma).
// Props: text — site.json → article.newsletter; form — site.json → form;
//        send — false only on /styleguide: the check works, but nothing is sent.
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { checkEmail } from '@/lib/form-checks'

function Newsletter({ text, form, send = true }) {
  const [error, setError] = useState()
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [done, setDone] = useState(false)
  const emailError = (v) => form.fields.email.errors[checkEmail(v)]

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const found = emailError(data.get('email'))
    setError(found)
    if (found || !send) return
    data.append('access_key', form.accessKey)
    data.append('subject', text.emailSubject)
    data.append('from_name', form.fromName)
    setSending(true)
    setSendError(false)
    try {
      const res = await fetch(form.endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      const result = await res.json()
      if (!result.success) throw new Error(result.message)
      setDone(true)
    } catch {
      setSendError(true)
    }
    setSending(false)
  }

  return (
    <section data-slot="newsletter" className="flex flex-col gap-6 rounded-24 bg-gray-50 p-6 md:p-10 lg:flex-row lg:items-center lg:gap-16">
      <div className="flex flex-col gap-2 lg:flex-1">
        <h2 className="text-header-24 font-semibold text-gray-900">{text.title}</h2>
        <p className="text-body-16 text-gray-600">{text.description}</p>
      </div>
      <div className="lg:flex-1" aria-live="polite">
        {done ? (
          <p className="text-body-16 font-medium text-gray-900">{text.success}</p>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-2">
            <div className="flex flex-col gap-3 md:flex-row md:items-start">
              <Field id="nl-email" label={text.label} error={error} className="md:flex-1">
                <Input
                  id="nl-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={text.placeholder}
                  onChange={() => setError(undefined)}
                  onBlur={(e) => e.target.value.trim() && setError(emailError(e.target.value))}
                />
              </Field>
              {/* the button lines up with the field, below its label (token field-label) */}
              <Button type="submit" variant="primary" size="l" loading={sending} className="md:mt-field-label">
                {text.submit}
              </Button>
            </div>
            {/* Spam trap: hidden from people, bots tick it and Web3Forms then drops the message. */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {sendError ? (
              <p role="alert" className="text-body-12 text-coral-500">
                {form.error}
              </p>
            ) : (
              <p className="text-body-12 text-gray-500">{text.note}</p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}

export { Newsletter }

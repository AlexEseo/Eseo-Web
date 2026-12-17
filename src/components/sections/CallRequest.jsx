// CallRequest: the "Book an intro call" card with its form, on the Contact page. Figma "Card · Book an intro call".
// Look: white card with a light border and the soft blue shadow (shadow-glass-card), so it stands out over the Contact decor.
// Fields: name, work email (side by side from tablet up), preferred day, preferred time (also side by side).
// Phone: all four fields one under another (Figma "Contacts · mobile").
// Checks: the same as in the "Let's talk" form (src/lib/form-checks.js), with the same messages (site.json → form.fields).
// Day: the next 10 working days, counted in the visitor's browser (src/lib/work-days.js); the first one is chosen
// once the page is running. Time: the list in site.json → contact.card.time, in US Central Time: the field shows
// the zone as a small grey hint (time.hint), and the email gets the time with the zone (time.zone).
// Sending: the answers go to Web3Forms (site.json → form.endpoint + accessKey), which emails them to info@eseoads.com.
// Then the visitor is taken to the "Request received" page (contact.card.successPath).
// If sending fails, a message (form.error) appears above the button and the answers stay in the fields.
// Props: text — site.json → contact.card; form — site.json → form (field texts, errors, Web3Forms settings);
//        send — false only on /styleguide: the checks work, but nothing is sent.
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { SelectField } from '@/components/ui/select-field'
import { checkEmail, checkName, emailDomain, emailNote } from '@/lib/form-checks'
import { nextWorkDays } from '@/lib/work-days'

function CallRequest({ text, form, send = true }) {
  const f = form.fields
  const [days, setDays] = useState([])
  const [day, setDay] = useState('')
  const [time, setTime] = useState('')
  const [errors, setErrors] = useState({})
  const [note, setNote] = useState()
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)

  // Dates depend on today, so they are counted in the browser, not when the page is published.
  useEffect(() => {
    const list = nextWorkDays(10)
    setDays(list)
    setDay(list[0])
    setTime(text.time.default)
  }, [text.time.default])

  const clearError = (key) => () => setErrors((old) => (old[key] ? { ...old, [key]: undefined } : old))
  const nameError = (v) => f.name.errors[checkName(v)]
  const emailError = (v) => f.email.errors[checkEmail(v)]
  const noteFor = (v) => f.email.notes[emailNote(v)]?.replace('{domain}', emailDomain(v))
  const checkOnLeave = (key, toError) => (e) => {
    if (e.target.value.trim()) setErrors((old) => ({ ...old, [key]: toError(e.target.value) }))
    if (key === 'email') setNote(noteFor(e.target.value))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const found = { name: nameError(data.get('name')), email: emailError(data.get('email')) }
    setErrors(found)
    if (Object.values(found).some(Boolean) || !send) return

    data.set('day', day)
    data.set('time', `${time} ${text.time.zone}`)
    data.append('access_key', form.accessKey)
    data.append('subject', text.emailSubject)
    data.append('from_name', form.fromName)
    setSending(true)
    setSendError(false)
    try {
      const res = await fetch(form.endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
      const result = await res.json()
      if (!result.success) throw new Error(result.message)
      window.location.assign(text.successPath)
    } catch {
      setSendError(true)
      setSending(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-20 border border-gray-200 bg-gray-0 p-6 shadow-glass-card md:p-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-header-24 font-semibold text-gray-900">{text.title}</h2>
        <p className="text-body-16 text-gray-600">{text.body}</p>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Field id="cr-name" label={f.name.label} required error={errors.name} className="md:flex-1">
          <Input
            id="cr-name"
            name="name"
            autoComplete="name"
            maxLength={120}
            placeholder={f.name.placeholder}
            onChange={clearError('name')}
            onBlur={checkOnLeave('name', nameError)}
          />
        </Field>
        <Field id="cr-email" label={f.email.label} required error={errors.email} note={note} className="md:flex-1">
          <Input
            id="cr-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={f.email.placeholder}
            onChange={() => {
              clearError('email')()
              setNote(undefined)
            }}
            onBlur={checkOnLeave('email', emailError)}
          />
        </Field>
      </div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Field id="cr-day" label={text.day.label} className="md:flex-1">
          <SelectField id="cr-day" options={days} placeholder={text.day.placeholder} value={day} onValueChange={setDay} />
        </Field>
        <Field id="cr-time" label={text.time.label} hint={text.time.hint} className="md:flex-1">
          <SelectField id="cr-time" options={text.time.options} placeholder={text.time.placeholder} value={time} onValueChange={setTime} />
        </Field>
      </div>
      {/* Spam trap: hidden from people, bots tick it and Web3Forms then drops the message. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {sendError && (
        <p role="alert" className="text-center text-body-14 text-coral-500">
          {form.error}
        </p>
      )}
      <Button type="submit" variant="primary" size="l" loading={sending} className="w-full">
        {text.submit}
      </Button>
    </form>
  )
}

export { CallRequest }

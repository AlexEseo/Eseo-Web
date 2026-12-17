// StatusScreen: a full-screen grey message with a huge pale word behind it (blue fading to transparent, top to bottom).
// Used by the 404 page ("404") and the "Request received" page ("OK"). Figma pages "404" and "Success".
// Props:
//   code:     the huge background word, e.g. "404" or "OK" (hidden from screen readers)
//   label, title, body: texts (title may contain "\n" for the desktop line break)
//   footnote: small grey line under the buttons (optional)
//   children: the buttons
// Title: 40 on phones (Figma mobile, fixed), 64 from tablet up.
import { SectionLabel } from '@/components/ui/section-label'

function StatusScreen({ code, label, title, body, footnote, children }) {
  return (
    <section className="relative isolate flex min-h-not-found items-center justify-center overflow-hidden bg-gray-100 px-5 py-16 md:px-20">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 bg-linear-to-b from-brand-100 to-transparent bg-clip-text text-center text-display-220 font-semibold text-transparent select-none md:text-display-520"
      >
        {code}
      </p>
      <div className="flex w-full max-w-(--container-not-found) flex-col items-center gap-4 text-center md:gap-5">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="text-display-40-fixed font-semibold text-gray-900 md:text-display-64 md:whitespace-pre-line">{title}</h1>
        <p className="max-w-(--container-hero-sub) text-body-14 text-gray-600 md:text-body-16">{body}</p>
        <div className="mt-3 flex w-full flex-col items-center gap-3 md:w-auto md:flex-row">{children}</div>
        {footnote && <p className="text-body-12 text-gray-500">{footnote}</p>}
      </div>
    </section>
  )
}

export { StatusScreen }

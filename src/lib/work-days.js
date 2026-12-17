// The next working days (Mon–Fri) for the "Preferred day" choice on the Contact page, e.g. "Wed, 17 Dec".
// Counted in the visitor's browser, from tomorrow (a call can't be booked for today).
// count: how many days to offer.
export function nextWorkDays(count, from = new Date()) {
  const days = []
  const day = new Date(from)
  while (days.length < count) {
    day.setDate(day.getDate() + 1)
    const weekday = day.getDay()
    if (weekday !== 0 && weekday !== 6) {
      const part = (options) => day.toLocaleDateString('en-GB', options)
      days.push(`${part({ weekday: 'short' })}, ${part({ day: 'numeric' })} ${part({ month: 'short' })}`)
    }
  }
  return days
}

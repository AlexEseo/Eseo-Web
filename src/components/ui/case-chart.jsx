// CaseChart: line chart on a case study page. Figma "Visual · Chart · leads and organic traffic".
// Grey card: title and legend on top, horizontal grid lines with their values on the left, one line per series
// with a dot for every month and the final result written after the last dot, month names under the plot.
// The plot stretches to the card width (the lines are drawn in a box that scales; dots and texts keep their size).
// Phone: months are shortened ("M1"), the legend goes under the title.
// Props:
//   chart: { title, ticks: [100, 105, ...] (grid lines, bottom to top), series: [{ name, tone: "strong" | "light",
//            values: [one per month], result: "+12%" }], note }  — from the case file (src/content/case-studies)
//   month, monthShort: "Month" / "M" (site.json → caseStudy)
import { cn } from '@/lib/utils'

const tones = {
  strong: { line: 'stroke-brand-600', dot: 'bg-brand-600' },
  light: { line: 'stroke-brand-200', dot: 'bg-brand-200' },
}

function CaseChart({ chart, month, monthShort, className }) {
  const { ticks, series } = chart
  const low = ticks[0]
  const high = ticks[ticks.length - 1]
  const count = series[0].values.length
  // Position inside the data area, in % (0 = left / bottom edge).
  const x = (i) => (i / (count - 1)) * 100
  const y = (v) => ((v - low) / (high - low)) * 100

  return (
    <figure data-slot="case-chart" className={cn('flex flex-col gap-3 rounded-20 bg-gray-50 p-6', className)}>
      <figcaption className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <span className="text-body-14 font-semibold text-gray-900">{chart.title}</span>
        <span className="flex gap-4">
          {series.map((s) => (
            <span key={s.name} className="flex items-center gap-2 text-body-12 text-gray-600">
              <span aria-hidden="true" className={cn('size-2 rounded-full', tones[s.tone].dot)} />
              {s.name}
            </span>
          ))}
        </span>
      </figcaption>

      {/* Plot: value labels in the left 40, data between 56 from the left and 72 from the right (room for the result). */}
      <div className="relative h-chart-plot" role="img" aria-label={series.map((s) => `${s.name}: ${s.result}`).join(', ')}>
        <div className="absolute inset-y-3 right-0 left-0">
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0" style={{ bottom: `${y(t)}%` }}>
              <span className="absolute left-0 w-chart-axis -translate-y-1/2 text-right text-body-12 text-gray-500">{t}</span>
              <span className="absolute right-0 left-10 border-t border-gray-200" />
            </div>
          ))}
        </div>
        <div className="absolute inset-y-3 right-18 left-14">
          <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {/* Drawn last = on top: the first series (the strong line) goes over the others, as in Figma. */}
            {[...series].reverse().map((s) => (
              <polyline
                key={s.name}
                points={s.values.map((v, i) => `${x(i)},${100 - y(v)}`).join(' ')}
                fill="none"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                className={tones[s.tone].line}
              />
            ))}
          </svg>
          {series.map((s) => (
            <div key={s.name}>
              {s.values.map((v, i) => (
                <span
                  key={i}
                  className={cn('absolute size-2 -translate-x-1/2 translate-y-1/2 rounded-full', tones[s.tone].dot)}
                  style={{ left: `${x(i)}%`, bottom: `${y(v)}%` }}
                />
              ))}
              <span
                className="absolute left-full ml-3 translate-y-1/2 text-body-12 font-semibold text-gray-900"
                style={{ bottom: `${y(s.values[count - 1])}%` }}
              >
                {s.result}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="relative mr-18 ml-14 text-body-12 text-gray-500">
        {/* Invisible letter: gives the row the height of one line (the month names are placed on top of it). */}
        <span className="invisible">M</span>
        {series[0].values.map((_, i) => (
          <span key={i} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${x(i)}%` }}>
            <span className="md:hidden">{`${monthShort}${i + 1}`}</span>
            <span className="hidden md:inline">{`${month} ${i + 1}`}</span>
          </span>
        ))}
      </div>
      <p className="text-body-12 text-gray-500">{chart.note}</p>
    </figure>
  )
}

export { CaseChart }

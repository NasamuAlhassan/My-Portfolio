'use client'

import { useRef, useState } from 'react'
import { useReveal } from '@/components/motion/useReveal'
import { corpusSources, corpusTotalLabel } from '@/lib/data'

// One colour per source, in data order, darkest first.
const SHADES = ['#1D4A2F', '#3E8C5C', '#8FBFA3', '#6BAE87', '#A8CBB6', '#C7D9CC']

export default function CorpusBar() {
  const ref = useRef<HTMLDivElement>(null)
  // Bars render at full width in the HTML; they only grow in from zero in a
  // real browser, when the chart starts below the fold.
  const phase = useReveal(ref, { rootMargin: '0px 0px -25% 0px' })
  const [active, setActive] = useState<number | null>(null)

  return (
    <div ref={ref}>
      <div className="flex items-baseline justify-between mb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
          Corpus provenance
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint num">
          {corpusTotalLabel}
        </p>
      </div>

      {/* Stacked bar */}
      <div className="flex h-14 w-full gap-px overflow-hidden rounded-sm bg-stone">
        {corpusSources.map((s, i) => (
          <div
            key={s.name}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            style={{
              backgroundColor: SHADES[i % SHADES.length],
              flexBasis: 0,
              flexGrow: phase === 'armed' ? 0 : s.share,
              opacity: active === null || active === i ? 1 : 0.45,
              transition:
                phase === 'shown'
                  ? `flex-grow 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${0.12 + i * 0.09}s, opacity 0.3s`
                  : 'opacity 0.3s',
            }}
            className="relative cursor-default"
          >
            <span className="sr-only">
              {s.name}: {s.share}%
            </span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {corpusSources.map((s, i) => (
          <li
            key={s.name}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="flex items-center gap-2.5 py-0.5"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[2px] transition-transform duration-300"
              style={{
                backgroundColor: SHADES[i % SHADES.length],
                transform: active === i ? 'scale(1.35)' : 'scale(1)',
              }}
            />
            <span className="font-sans text-sm text-ink-muted flex-1">{s.name}</span>
            <span className="font-mono text-[11px] text-ink-faint num">{s.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

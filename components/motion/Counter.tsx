'use client'

import { useEffect, useRef, useState } from 'react'
import { useReveal } from './useReveal'

/**
 * Counts up to a numeric target parsed out of `value`, preserving the
 * decimal places and thousands separators of the original string.
 *
 * The real figure is what the server renders, so crawlers, AI readers and
 * visitors without JavaScript read "2,000", never "0". The count-up only runs
 * in a real browser, for figures that start below the fold.
 */
export default function Counter({
  value,
  duration = 1500,
  className,
}: {
  value: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const phase = useReveal(ref, { rootMargin: '0px 0px -20% 0px' })

  const target = Number(value.replace(/,/g, ''))
  const decimals = value.includes('.') ? value.split('.')[1].length : 0
  const grouped = value.includes(',')
  const numeric = Number.isFinite(target)

  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!numeric) return
    if (phase === 'armed') {
      setDisplay(format(0, decimals, grouped))
      return
    }
    if (phase !== 'shown') return

    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      setDisplay(t === 1 ? value : format(target * eased, decimals, grouped))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase, numeric, target, decimals, grouped, duration, value])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}

function format(n: number, decimals: number, grouped: boolean) {
  return n.toLocaleString('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouped,
  })
}

'use client'

import { useRef, type CSSProperties, type ReactNode } from 'react'
import { useReveal } from './useReveal'

/**
 * Fades content up as it scrolls into view. Content is visible in the
 * server-rendered HTML; see useReveal for when it is hidden and animated.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 14,
  className,
  once = true,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const phase = useReveal(ref, { once })

  return (
    <div
      ref={ref}
      data-reveal={phase}
      className={className}
      style={{ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px` } as CSSProperties}
    >
      {children}
    </div>
  )
}

'use client'

import { useEffect, useState, type RefObject } from 'react'

/**
 * static: shown as server-rendered (no JS, bots, reduced motion, or already on screen)
 * armed:  hidden, waiting to scroll into view
 * shown:  animating in
 */
export type RevealPhase = 'static' | 'armed' | 'shown'

/**
 * Scroll-reveal that never hides content by default.
 *
 * The server always renders content fully visible. Only after hydration, and
 * only in a real browser (the `motion` class set in the document head), are
 * elements that are still below the fold hidden and then animated in. Anything
 * already on screen is left exactly as painted, so there is no flash, and
 * crawlers, AI readers, screenshot tools and visitors without JavaScript always
 * get the full page.
 */
export function useReveal(
  ref: RefObject<Element>,
  { once = true, threshold = 0, rootMargin = '0px 0px -12% 0px' }: { once?: boolean; threshold?: number; rootMargin?: string } = {},
): RevealPhase {
  const [phase, setPhase] = useState<RevealPhase>('static')

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    if (!document.documentElement.classList.contains('motion')) return

    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight && box.bottom > 0) return

    setPhase('armed')
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting) {
          setPhase('shown')
          if (once) io.disconnect()
        } else if (!once) {
          setPhase('armed')
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [ref, once, threshold, rootMargin])

  return phase
}

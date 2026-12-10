'use client'

import { useEffect, useId, useState } from 'react'
import { ChevronDown, Plus } from 'lucide-react'

/**
 * Long material sits behind a big, bold bar so it is obvious there is more
 * here. The text inside is always part of the page: it only collapses in
 * height, so search engines, AI readers and screen-reader users who expand it
 * all get the full content. Without JavaScript it simply shows open.
 */
export default function Disclosure({
  label,
  hint,
  openLabel,
  children,
  className = '',
}: {
  label: string
  /** One line saying what is inside. */
  hint?: string
  openLabel?: string
  children: React.ReactNode
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const id = useId()
  useEffect(() => setMounted(true), [])

  const state = open ? 'true' : 'false'
  // Collapsed content can't take keyboard focus, but stays in the document.
  const inertProps = mounted && !open ? ({ inert: '' } as Record<string, string>) : {}

  return (
    <div className={`group ${className}`} data-open={state}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="disc-summary flex w-full cursor-pointer items-center justify-between gap-4 rounded-[22px] px-5 py-5 text-left group-data-[open=true]:[animation:none] sm:px-8 sm:py-7"
      >
        <span className="flex min-w-0 items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold text-night sm:h-14 sm:w-14">
            <Plus
              size={28}
              strokeWidth={2.8}
              className="transition-transform duration-300 group-data-[open=true]:rotate-45"
              aria-hidden
            />
          </span>
          <span className="min-w-0 text-left">
            <span className="block font-serif text-2xl leading-tight sm:text-3xl">
              <span className="group-data-[open=true]:hidden">{label}</span>
              <span className="hidden group-data-[open=true]:inline">{openLabel ?? 'Show less'}</span>
            </span>
            {hint && (
              <span className="mt-1 block font-sans text-sm leading-snug opacity-90 group-data-[open=true]:hidden sm:text-base">
                {hint}
              </span>
            )}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full border-2 border-current px-3 py-1.5 font-sans text-sm font-bold sm:px-5 sm:py-2 sm:text-base">
          <span className="group-data-[open=true]:hidden">Open</span>
          <span className="hidden group-data-[open=true]:inline">Close</span>
          <ChevronDown
            size={18}
            strokeWidth={2.8}
            className="disc-bob group-data-[open=true]:rotate-180 group-data-[open=true]:animate-none"
            aria-hidden
          />
        </span>
      </button>
      <div id={id} role="region" aria-label={label} className="collapse-body" data-open={state} {...inertProps}>
        <div className="collapse-inner">
          <div className="pt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}

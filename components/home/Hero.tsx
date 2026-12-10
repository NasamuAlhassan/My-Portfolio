'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import type { CSSProperties } from 'react'
import { heroStats, nexus, personalInfo, positioning, proof } from '@/lib/data'

/** Entrance timing for the CSS-only hero animation (see globals.css). */
const enter = (delay: number, y = 12, dur = 0.7) =>
  ({ '--hero-delay': `${delay}s`, '--hero-y': `${y}px`, '--hero-dur': `${dur}s` }) as CSSProperties

export default function Hero() {
  // A short muted loop of Nexus in real use. Skipped for visitors who prefer
  // reduced motion or have data saver on; the still frame stays.
  const [loop, setLoop] = useState(false)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    setLoop(!reduce && !saver)
  }, [])

  const plain = positioning.claim.slice(0, positioning.claim.length - positioning.accent.length)

  return (
    <section id="hero" className="relative overflow-hidden bg-paper">
      {/* soft colour wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 85% 10%, rgba(217,154,30,.16), transparent 70%), radial-gradient(50% 45% at 0% 100%, rgba(15,81,50,.10), transparent 70%)',
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-content items-center gap-12 px-5 pb-16 pt-28 sm:px-6 sm:pt-32 lg:min-h-[86svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-20">
        <div>
          <h1 className="hero-in" style={enter(0.1, 12, 0.7)}>
            <span className="block font-serif text-[2.6rem] leading-[0.95] tracking-[-0.02em] text-ink sm:text-6xl">
              {personalInfo.name}
            </span>{' '}
            <span className="mt-3 block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-kred sm:text-xs sm:tracking-[0.2em]">
              {positioning.eyebrow}
            </span>
          </h1>

          <p
            className="hero-in display-xl mt-7 text-ink"
            style={{ fontSize: 'clamp(2.1rem, 4.6vw, 4.1rem)', ...enter(0.2, 24, 0.9) }}
          >
            {plain}
            <em className="relative whitespace-nowrap text-forest">
              <span className="relative z-10">{positioning.accent}</span>
              <span
                className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.22em] rounded-full bg-gold/70"
                aria-hidden
              />
            </em>
          </p>

          <p
            className="hero-in mt-7 max-w-[52ch] font-sans text-base leading-[1.6] text-ink-muted sm:text-lg"
            style={enter(0.45)}
          >
            {positioning.support}
          </p>

          <ul className="hero-in mt-8 grid max-w-[600px] grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4" style={enter(0.52)}>
            {heroStats.map((m) => (
              <li key={m.label} className="border-l-2 border-gold pl-3">
                <p className="num font-serif text-3xl leading-none text-ink sm:text-[2.1rem]">
                  {m.value}
                  {m.unit && <span className="text-forest">{m.unit}</span>}
                </p>
                <p className="mt-1.5 font-sans text-[12.5px] leading-snug text-ink-muted">{m.label}</p>
              </li>
            ))}
          </ul>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={enter(0.6)}>
            <a href="#nexus" className="btn-primary">
              <span className="play-dot" aria-hidden />
              <span>Watch a blind user run Nexus</span>
            </a>
            <a href="#live" className="btn-outline">
              <span>Try the live apps</span>
              <ArrowRight size={15} />
            </a>
            <a
              href={personalInfo.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline ml-1 font-sans text-sm font-medium text-ink-muted hover:text-ink"
            >
              Hugging Face
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        {/* The product, moving */}
        <div className="hero-card-in relative mx-auto w-full max-w-[560px] lg:max-w-none" style={{ rotate: '1.5deg' }}>
          <a
            href="#nexus"
            aria-label="Watch the Nexus video: a blind user running Nexus"
            className="group relative block overflow-hidden rounded-[26px] border-[6px] border-surface bg-night shadow-[0_30px_60px_-28px_rgba(20,16,10,.55)]"
          >
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
              <img
                src={nexus.video.poster}
                alt={nexus.video.posterAlt}
                width={1280}
                height={720}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover"
              />
              {loop && (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={nexus.video.poster}
                  aria-hidden
                  tabIndex={-1}
                  className="absolute inset-0 h-full w-full object-cover"
                >
                  <source src={nexus.clip.webm} type="video/webm" />
                  <source src={nexus.clip.mp4} type="video/mp4" />
                </video>
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" aria-hidden />
              <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur">
                <span className="flex h-3 items-end gap-[3px] text-signal" aria-hidden>
                  <i className="eq-bar" style={{ animationDelay: '0s' }} />
                  <i className="eq-bar" style={{ animationDelay: '-0.3s' }} />
                  <i className="eq-bar" style={{ animationDelay: '-0.6s' }} />
                  <i className="eq-bar" style={{ animationDelay: '-0.15s' }} />
                </span>
                Real use
              </span>
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                <span className="font-serif text-xl leading-tight text-white sm:text-2xl">
                  Nexus, in a blind user’s hands
                </span>
                <span className="relative inline-flex shrink-0">
                  <span className="ping-ring absolute inset-0 rounded-full bg-signal" aria-hidden />
                  <span className="relative inline-flex items-center gap-2 rounded-full bg-signal px-5 py-2.5 font-sans text-sm font-bold text-night transition-transform group-hover:scale-105">
                    Watch
                    <ArrowRight size={15} />
                  </span>
                </span>
              </span>
            </div>
          </a>

          {/* What the user says, and what Nexus keeps safe */}
          <div className="float-a absolute -top-9 left-4 z-20 hidden max-w-[230px] rounded-2xl rounded-bl-sm border border-stone bg-surface px-4 py-3 shadow-[0_18px_40px_-20px_rgba(20,16,10,.5)] sm:block lg:-left-6" style={{ ['--r' as string]: '-3deg' }}>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-kred">She says, in Twi</p>
            <p className="mt-1 font-serif text-lg leading-snug text-ink">“Soma sidi anum ma me yere”</p>
            <p className="mt-0.5 font-sans text-[12px] text-ink-muted">Send five cedis to my wife</p>
          </div>
          <div className="float-b absolute -bottom-8 left-[24%] z-20 inline-flex items-center gap-2 rounded-full bg-kgreen px-4 py-2.5 font-sans text-[13px] font-bold text-white shadow-[0_14px_30px_-14px_rgba(0,0,0,.6)]" style={{ ['--r' as string]: '2deg' }}>
            <ShieldCheck size={16} className="text-signal" aria-hidden />
            The PIN never leaves the phone
          </div>

          <div className="gold-badge absolute -right-2 -top-7 max-w-[200px] rotate-3 text-[13px] leading-snug sm:-right-5">
            <span className="block font-serif text-3xl font-normal leading-none">Top 5</span>
            MTN Ghana Tɛkyerɛma Pa Hackathon 2026
          </div>
        </div>
      </div>

      <div className="kente h-1.5 w-full" aria-hidden />

      {/* Proof strip */}
      <div className="relative z-10 border-b border-stone bg-surface">
        <div className="mx-auto grid max-w-content grid-cols-2 lg:grid-cols-4">
          {proof.map((p, i) => (
            <div
              key={p.title}
              style={enter(0.8 + i * 0.08, 0, 0.6)}
              className={`hero-in px-5 py-6 sm:px-6 ${i % 2 === 0 ? 'border-r border-stone' : ''} ${
                i < 2 ? 'border-b border-stone lg:border-b-0' : ''
              } ${i === 1 ? 'lg:border-r' : ''}`}
            >
              <p className="font-serif text-xl leading-tight text-ink sm:text-2xl">{p.title}</p>
              <p className="mt-1.5 font-sans text-[12.5px] leading-snug text-ink-muted">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Reveal from '@/components/motion/Reveal'
import { experience } from '@/lib/data'

/**
 * Set out like a CV: dates in a left column, role and organisation on the
 * right. Reviewers scan titles and dates down the left edge first.
 */
export default function Experience() {
  const current = experience.filter((e) => e.current)
  const earlier = experience.filter((e) => !e.current)

  return (
    <section id="experience" className="rule veil-warm">
      <div className="max-w-content mx-auto px-5 sm:px-6 py-20 sm:py-24">
        <Reveal>
          <p className="section-label">04 · Experience</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-heading-sm mt-5 mb-12">Roles, newest first</h2>
        </Reveal>

        {[
          { title: 'Current', items: current },
          { title: 'Earlier', items: earlier },
        ].map((group) => (
          <div key={group.title} className="mb-14 last:mb-0">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">{group.title}</p>
            <ol className="border-t border-stone">
              {group.items.map((item) => (
                <li key={`${item.role}-${item.org}`} className="border-b border-stone">
                  <Reveal className="grid gap-2 py-6 md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
                    <p className="font-mono text-[12px] leading-6 text-forest">
                      {item.period}
                      {item.current && (
                        <span className="ml-2 rounded-full bg-forest/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] md:ml-0 md:mt-2 md:block md:w-fit">
                          Current
                        </span>
                      )}
                    </p>
                    <div>
                      <h3 className="font-sans text-lg font-bold leading-snug tracking-[-0.01em] text-ink sm:text-xl">
                        {item.role}
                        {item.org && <span className="font-semibold text-forest">, {item.org}</span>}
                      </h3>
                      <p className="mt-2 max-w-[75ch] font-sans text-[15px] leading-[1.7] text-ink-muted">{item.description}</p>
                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-3 max-w-[75ch] space-y-1.5">
                          {item.highlights.map((h) => (
                            <li
                              key={h}
                              className="relative pl-4 font-sans text-[14.5px] leading-[1.65] text-ink-muted before:absolute before:left-0 before:text-forest before:content-['·']"
                            >
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}

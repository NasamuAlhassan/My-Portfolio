/*
 * Machine-readable views of the site, generated from lib/data.ts so they never
 * drift from the page: a plain-text profile (served at /llms.txt) and
 * schema.org structured data (embedded in every page).
 */
import {
  about,
  certifications,
  education,
  experience,
  glance,
  nexus,
  openResources,
  papers,
  personalInfo,
  preprint,
  projectKindLabels,
  projects,
  researchAgenda,
  skills,
  type Metric,
} from '@/lib/data'
import { SITE_URL } from '@/lib/site'

export const profileRole = 'Machine Learning Researcher and Engineer'

export const profileHeadline =
  'Machine learning researcher and engineer working on speech recognition, speech synthesis and machine translation for low-resource languages, and on AI products for health, accessibility and finance.'

export const profileDescription =
  'Machine learning researcher and engineer (speech recognition, speech synthesis, machine translation). Co-built Nexus, a voice assistant for blind and low-vision users with 400+ users; trained KASA-42, one speech model for 42 languages (30.2% WER, 96.8% language ID); released 40+ open models, an 81.7-hour speech dataset and a sole-author preprint.'

const metricLine = (m: Metric) => `${m.label}: ${m.value}${m.unit ?? ''}${m.source ? ` (${m.source})` : ''}`

/** The whole portfolio as Markdown, for AI tools, screen readers and slow connections. */
export function buildProfileText(): string {
  const out: string[] = []
  const line = (s = '') => out.push(s)

  line(`# ${personalInfo.name}`)
  line()
  line(`> ${profileHeadline} Based in Accra, Ghana; open to remote work.`)
  line()
  line(`- Website: ${SITE_URL}`)
  line(`- Email: ${personalInfo.email}`)
  line(`- CV (PDF): ${SITE_URL}/Resume.pdf`)
  line(`- GitHub: ${personalInfo.github}`)
  line(`- Hugging Face (models, datasets, demos): ${personalInfo.huggingface}`)
  line(`- LinkedIn: ${personalInfo.linkedin}`)
  line()
  line(
    `This is the text version of the portfolio, generated from the same data as the web page. Updated ${new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}.`,
  )
  line()

  line('## Key numbers')
  line()
  for (const m of glance) line(`- ${metricLine(m)}`)
  line()

  line('## Summary')
  line()
  line(about)
  line()

  line('## Current roles')
  line()
  for (const e of experience.filter((x) => x.current)) {
    line(`- ${e.role}${e.org ? `, ${e.org}` : ''} (${e.period}): ${e.description}`)
  }
  line()

  line(`## Flagship: ${nexus.title} (formerly ${nexus.formerly})`)
  line()
  line(nexus.summary)
  line()
  line(`Recognition: ${nexus.recognition}`)
  line()
  line(`Privacy: ${nexus.privacy}`)
  line()
  line('Figures:')
  for (const m of nexus.metrics) line(`- ${metricLine(m)}`)
  line()
  line(nexus.next)
  line()
  line(`- Video of a blind user running Nexus: ${nexus.video.href}`)
  for (const m of nexus.more) line(`- ${m.title}: ${m.href}`)
  line()

  line('## Research')
  line()
  line(
    `- Preprint (${preprint.authorship.toLowerCase()}): "${preprint.title}", ${preprint.venue}, ${preprint.date}. DOI ${preprint.doi}. ${preprint.href}. ${preprint.earlier.label}: DOI ${preprint.earlier.doi}.`,
  )
  line(`- Papers in preparation: ${papers.titles.map((t) => `"${t}"`).join('; ')}. ${papers.status}`)
  for (const t of certifications.filter((c) => c.type === 'talk')) {
    line(`- Talk: "${t.title}", ${t.issuer}${t.date ? `, ${t.date}` : ''}`)
  }
  line()

  line(`## Projects (${projects.length})`)
  line()
  for (const kind of Object.keys(projectKindLabels) as (keyof typeof projectKindLabels)[]) {
    const group = projects.filter((p) => p.kind === kind)
    if (!group.length) continue
    line(`### ${projectKindLabels[kind]}`)
    line()
    for (const p of group) {
      line(`#### ${p.title}`)
      line()
      line(`${p.year}${p.status ? ` · ${p.status}` : ''}`)
      line()
      line(p.description)
      if (p.metrics?.length) {
        line()
        for (const m of p.metrics) line(`- ${metricLine(m)}`)
      }
      if (p.links.length) {
        line()
        line(`Links: ${p.links.map((l) => `${l.label} ${l.href}`).join(' | ')}`)
      }
      line()
    }
  }

  line('## Open models, datasets and demos')
  line()
  for (const r of openResources) line(`- ${r.name} (${r.type}): ${r.note}. ${r.href}`)
  line()

  line('## Experience')
  line()
  for (const e of experience) {
    line(`### ${e.role}${e.org ? `, ${e.org}` : ''}`)
    line()
    line(`${e.period}. ${e.description}`)
    for (const h of e.highlights ?? []) line(`- ${h}`)
    line()
  }

  line('## Education')
  line()
  for (const e of education) {
    line(`- ${e.institution}: ${e.degree} (${e.period}). ${e.grade}.${e.details ? ` ${e.details}.` : ''}`)
    for (const h of e.highlights) line(`  - ${h}`)
  }
  line()

  line('## Awards and programmes')
  line()
  for (const c of certifications.filter((x) => x.type === 'award')) {
    line(`- ${c.title}, ${c.issuer}${c.date ? ` (${c.date})` : ''}`)
  }
  line()

  line('## Certifications')
  line()
  for (const c of certifications.filter((x) => x.type === 'certification')) {
    line(`- ${c.title}, ${c.issuer}${c.date ? ` (${c.date})` : ''}${c.credential ? `. ${c.credential}` : ''}`)
  }
  line()

  line('## Leadership and community')
  line()
  for (const c of certifications.filter((x) => x.type === 'community')) {
    line(`- ${c.title}, ${c.issuer}`)
  }
  line()

  line('## Skills')
  line()
  for (const [group, items] of Object.entries(skills)) line(`- ${group}: ${items.join(', ')}`)
  line()

  line('## Research agenda')
  line()
  for (const r of researchAgenda) line(`- ${r.title} (${r.stage}): ${r.body}`)
  line()

  return out.join('\n')
}

/** schema.org data describing the person, the flagship and the released work. */
export function buildStructuredData() {
  const person = `${SITE_URL}/#person`
  const awards = certifications.filter((c) => c.type === 'award').map((c) => `${c.title}, ${c.issuer}${c.date ? ` (${c.date})` : ''}`)
  const datasets = openResources.filter((r) => r.type === 'Dataset')

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#page`,
        url: SITE_URL,
        name: `${personalInfo.name} · Portfolio`,
        mainEntity: { '@id': person },
        inLanguage: 'en',
      },
      {
        '@type': 'Person',
        '@id': person,
        name: personalInfo.name,
        alternateName: ['Prince N. Alhassan', 'P.N. Alhassan'],
        url: SITE_URL,
        email: `mailto:${personalInfo.email}`,
        image: `${SITE_URL}/og.jpg`,
        jobTitle: profileRole,
        description: profileHeadline,
        homeLocation: { '@type': 'Place', name: 'Accra, Ghana' },
        affiliation: [
          { '@type': 'Organization', name: 'HCI Lab, University of Ghana' },
          { '@type': 'Organization', name: 'GhanaNLP', url: 'https://ghananlp.org' },
          { '@type': 'CollegeOrUniversity', name: personalInfo.university },
        ],
        knowsAbout: [
          'Speech recognition',
          'Text-to-speech',
          'Machine translation',
          'Low-resource natural language processing',
          'Assistive technology',
          'Accessibility',
          'Voice user interfaces',
          'Full-stack software engineering',
        ],
        knowsLanguage: ['Kusaal', 'English'],
        award: awards,
        sameAs: [personalInfo.github, personalInfo.huggingface, personalInfo.linkedin],
      },
      {
        '@type': 'ScholarlyArticle',
        headline: preprint.title,
        name: preprint.title,
        author: { '@id': person },
        datePublished: '2026-11',
        publisher: { '@type': 'Organization', name: 'Research Square' },
        identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: preprint.doi },
        url: preprint.href,
        sameAs: [`https://doi.org/${preprint.doi}`, preprint.earlier.href],
      },
      {
        '@type': 'SoftwareApplication',
        name: nexus.title,
        alternateName: nexus.formerly,
        applicationCategory: 'Accessibility',
        operatingSystem: 'Android',
        description: nexus.summary,
        author: { '@id': person },
        award: nexus.recognition,
        url: `${SITE_URL}/#nexus`,
        sameAs: nexus.more.filter((m) => m.href.includes('github.com')).map((m) => m.href),
      },
      ...datasets.map((d) => ({
        '@type': 'Dataset',
        name: d.name,
        description: `${d.note}. Released openly on Hugging Face by ${personalInfo.name}.`,
        url: d.href,
        creator: { '@id': person },
      })),
    ],
  }
}

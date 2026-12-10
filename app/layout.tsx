import type { Metadata } from 'next'
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/site'
import { buildStructuredData, profileDescription } from '@/lib/profile'

const display = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-display',
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
})

const text = Inter_Tight({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-text',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Prince Nasamu Alhassan · Machine learning researcher and engineer',
    template: '%s · Prince Nasamu Alhassan',
  },
  description: profileDescription,
  keywords: [
    'Prince Nasamu Alhassan',
    'AI researcher',
    'speech recognition',
    'text-to-speech',
    'machine translation',
    'low-resource languages',
    'assistive technology',
    'accessibility',
    'Kusaal',
    'Twi',
  ],
  authors: [{ name: 'Prince Nasamu Alhassan', url: SITE_URL }],
  creator: 'Prince Nasamu Alhassan',
  alternates: {
    canonical: '/',
    types: { 'text/markdown': '/llms.txt' },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Prince Nasamu Alhassan · Machine learning researcher and engineer',
    description:
      'Speech recognition, speech synthesis and translation for low-resource languages, shipped inside working apps. 400+ Nexus users, 40+ open models, one speech model for 42 languages.',
    type: 'profile',
    firstName: 'Prince Nasamu',
    lastName: 'Alhassan',
    url: '/',
    siteName: 'Prince Nasamu Alhassan',
    images: [{ url: '/og.jpg', width: 1200, height: 627, alt: 'Prince Nasamu Alhassan presenting Nexus at the University of Ghana' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prince Nasamu Alhassan · Machine learning researcher and engineer',
    description:
      'Speech recognition, speech synthesis and translation for low-resource languages, shipped inside working apps. 400+ Nexus users, 40+ open models, one speech model for 42 languages.',
    images: ['/og.jpg'],
  },
  verification: {
    other: { 'analify-verification': 'rH0NrP9_bxmIpO0TCXK1Sx3u' },
  },
}

/*
 * Runs before first paint. Sets the theme, marks that scripts run (`js`, which
 * lets panels collapse) and, only for a real browser that allows motion, adds
 * `motion` (which lets content animate in). Bots, headless tools, link
 * previewers and reduced-motion users get the full page, fully visible.
 */
const HEAD_SCRIPT =
  "(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');d.dataset.theme=t==='dark'?'dark':'light'}catch(e){d.dataset.theme='light'}d.classList.add('js');try{var n=navigator,ua=n.userAgent||'';if(!n.webdriver&&!/bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|python|curl|wget|httpclient|electron|phantom|puppeteer|playwright|selenium/i.test(ua)&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion')}}catch(e){}})()"

const structuredData = JSON.stringify(buildStructuredData()).replace(/</g, '\\u003c')

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
        <script
          defer
          src="https://analify.dev/a/analify-43241105a910.js"
          integrity="sha384-2dso0ih/pYGlTpl+TApNV7zBIupk1cFNgCIPg21Vx+85NJM81mPNdHM1T2cZJ1ff"
          crossOrigin="anonymous"
          data-site="AN-73JNDS"
          data-clicks=""
        />
      </head>
      <body
        className={`${display.variable} ${text.variable} ${jetbrains.variable} font-sans antialiased text-ink`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

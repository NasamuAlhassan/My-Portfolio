import type { Metadata } from 'next'
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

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
  metadataBase: new URL('https://prince-alhassan.vercel.app'),
  title: {
    default: 'Prince Nasamu Alhassan · Accessibility and language technology for Africa',
    template: '%s · Prince Nasamu Alhassan',
  },
  description:
    'Prince Nasamu Alhassan is an independent researcher in Ghana building accessibility tools and language technology for African languages: Nexus, a voice-first assistant for blind users, open Kusaal translation and speech models, and voice-first systems for health and agriculture.',
  keywords: ['accessibility', 'assistive technology', 'speech recognition', 'machine translation', 'African languages', 'Kusaal', 'Twi', 'Ghana'],
  authors: [{ name: 'Prince Nasamu Alhassan' }],
  openGraph: {
    title: 'Prince Nasamu Alhassan · Independent researcher',
    description: 'Speech, translation and assistive AI for African languages and the people mainstream technology leaves out.',
    type: 'website',
    url: 'https://prince-alhassan.vercel.app',
    images: [{ url: '/og.jpg', width: 1200, height: 627, alt: 'Prince Nasamu Alhassan presenting Nexus at the University of Ghana' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.jpg'],
  },
  verification: {
    other: { 'analify-verification': 'rH0NrP9_bxmIpO0TCXK1Sx3u' },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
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

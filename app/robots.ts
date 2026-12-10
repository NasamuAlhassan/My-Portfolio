import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Open to every crawler, AI assistants included: the point of the site is to be read.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}

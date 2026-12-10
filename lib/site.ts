/**
 * The public address of the site, used for canonical links, link previews,
 * the sitemap and structured data.
 *
 * Order: an explicit NEXT_PUBLIC_SITE_URL, then Vercel's production domain
 * (Vercel picks the shortest custom domain, so princenasamualhassan.cv wins
 * over the vercel.app address as soon as it is added to the project), then
 * the vercel.app address.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/+$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (vercel) return `https://${vercel}`
  return 'https://prince-alhassan.vercel.app'
}

export const SITE_URL = resolveSiteUrl()

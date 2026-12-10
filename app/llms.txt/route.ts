import { buildProfileText } from '@/lib/profile'

// The whole portfolio as plain Markdown, built at deploy time from lib/data.ts.
export const dynamic = 'force-static'

export function GET() {
  return new Response(buildProfileText(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

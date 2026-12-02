/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    // Let other sites (e.g. LinkedIn's media picker) fetch public images and certificates.
    return ['/moments/:path*', '/certificates/:path*', '/previews/:path*', '/og.jpg'].map((source) => ({
      source,
      headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
    }))
  },
}

module.exports = nextConfig

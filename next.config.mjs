import { legacyRedirects } from './lib/legacy-redirects.mjs'

/** @type {import('next').NextConfig} */
/**
 * The old WordPress site was retired on 19 Dec 2026 (Miro): its pages are no longer
 * served. A private backup is in Google Drive ("CityAge old website backup (Dec 2026)").
 * Old addresses forward to the closest new page, or to the homepage.
 */

/** New pages: an old-style address with a trailing slash goes to the clean one. */
const NEW_PAGES = 'power|money|cities|frontiers|culture|people|studio|partners|purpose|subscribe|contact|privacy|search|ai-policy|cartoons'

const nextConfig = {
  // Old addresses end in "/". Keep them as they are, so the redirects below can match them.
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'rniqmxpmtqmnwqtawlnz.supabase.co',
        pathname: '/storage/v1/**',
      },
      // Free-to-use photos (Unsplash) used on the homepage lead.
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
    ],
    imageSizes: [48, 64, 96, 128, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86400,
  },
  async rewrites() {
    return {
      afterFiles: [
        // Legacy static pages in public/ served at clean URLs
        { source: '/next-vancouver', destination: '/next-vancouver.html' },
      ],
    }
  },
  async redirects() {
    return [
      // Clean URLs → locked-design pages
      { source: '/home', destination: '/', permanent: false },
      { source: '/the-next-vancouver', destination: '/next-vancouver', permanent: false },
      { source: '/contributors', destination: '/people', permanent: false },

      // Old pages that the new site replaces: forwarded permanently, so their Google standing moves across.
      { source: '/about-us/purpose/', destination: '/purpose', permanent: true },
      { source: '/about-us/', destination: '/purpose', permanent: true },
      { source: '/cityage-studio/', destination: '/studio', permanent: true },
      { source: '/knowledge-partners/', destination: '/partners', permanent: true },
      { source: '/privacy-policy/', destination: '/privacy', permanent: true },
      { source: '/forms/speakers/', destination: '/contact', permanent: true },
      { source: '/forms/', destination: '/contact', permanent: true },
      { source: '/do-you-want-to-do-something-knowledge-partner-inquiry/', destination: '/contact', permanent: true },
      { source: '/home-news/', destination: '/', permanent: true },
      // A WordPress template page, not an event.
      { source: '/past-events/event-template/', destination: '/past-events/', permanent: true },
      // The George Nield interview now lives in the magazine; one address for Google.
      {
        source: '/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo/',
        destination: '/magazine/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo',
        permanent: true,
      },

      // A trailing slash on a new page or story goes to the clean address.
      { source: `/:page(${NEW_PAGES})/`, destination: '/:page', permanent: true },
      { source: '/magazine/:slug/', destination: '/magazine/:slug', permanent: true },
      { source: '/frontiers/:slug/', destination: '/frontiers/:slug', permanent: true },

      // Old addresses Google still asks for, forwarded to the closest page on cityage.com
      // (see lib/legacy-redirects.mjs).
      ...legacyRedirects(),

      // Every other old WordPress address (they all ended in "/") now goes to the homepage.
      // New-site areas are left out so their own addresses keep working.
      {
        source: '/:path((?!_next|api|magazine|frontiers|cartoons|next-vancouver|northern-century|the-next-west|pulse|dispatches|78521|held-back).+)/',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

export default nextConfig

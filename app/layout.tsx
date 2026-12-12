import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { SITE_URL } from '@/lib/site'
import './globals.css'

// Newsreader (all text) is registered with @font-face in globals.css and
// preloaded below; --font-serif and --font-display point at it there.

// Google Analytics: the same property the WordPress site used, so the history stays in one place.
// Only the live site reports; previews would muddy the numbers.
const GA_ID = 'G-7XLR8W4M7S'
const GA_ON = process.env.VERCEL_ENV === 'production'

// Monospace for metadata, dates, verticals — not on the first cream screen
const jetbrains = localFont({
  src: '../public/fonts/jetbrains-mono-latin-wght-normal.woff2',
  variable: '--font-mono',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'CityAge | Intelligence for The Urban Planet',
  description: 'CityAge connects the leaders building the urban planet through invitation-only forums, films and a magazine. Since 2012. A network of 18,000.',
  // Link previews (LinkedIn, X, messages) for every page that does not set its own.
  openGraph: {
    type: 'website',
    siteName: 'CityAge',
    title: 'CityAge | Intelligence for The Urban Planet',
    description: 'Earth\u2019s two per cent. Where human and financial capital meet.',
    images: [{ url: '/earth-lights.jpg', width: 2560, height: 1288, alt: 'The Earth at night' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B0B0A',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={jetbrains.variable}
      style={{ backgroundColor: '#0B0B0A' }}
    >
      <head>
        <link
          rel="preload"
          href="/fonts/newsreader-latin-opsz-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/newsreader-latin-opsz-italic.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <style
          dangerouslySetInnerHTML={{
            __html:
              'html,body{background:#0B0B0A}.ca-photo{position:relative;overflow:hidden;display:block;width:100%}.ca-photo-banner{height:128px;max-width:1000px;width:calc(100% - 3rem);margin:0 auto}@media (min-width:768px){.ca-photo-banner{height:240px}}.ca-photo-lead{aspect-ratio:4/3}.ca-photo-well{aspect-ratio:4/3}.ca-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none}',
          }}
        />
      </head>
      <body
        className="font-serif antialiased bg-[#0B0B0A] text-[#F2EEE4] selection:bg-[#C5A059] selection:text-[#0B0B0A]"
        style={{ backgroundColor: '#0B0B0A' }}
      >
        {children}
        <Analytics />
        {GA_ON ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  )
}

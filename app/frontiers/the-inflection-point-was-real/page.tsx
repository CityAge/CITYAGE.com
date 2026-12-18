import { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import { Byline } from '@/components/retrofuture/byline'
import styles from '@/components/retrofuture/reader.module.css'
import { MagazineFooter } from '@/components/magazine-footer'
import Image from '@/components/site-image'
import { LIFTOFF_PHOTO, LIFTOFF_PHOTO_CREDIT } from '@/components/lead-liftoff'

import { miller, exchanges } from '@/lib/miller'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: miller.headline + ' — CityAge',
  description: miller.deck,
  alternates: { canonical: miller.href },
  openGraph: {
    title: miller.headline, description: miller.deck, siteName: 'CityAge',
    type: 'article', url: SITE_URL + miller.href,
    images: [{ url: '/retrofuture/leaving-earth.png', alt: 'A shuttle rises above a city' }],
  },
}

export default function MillerInterviewPage() {
  return (
    <Reader>

      <article>
        <header className={styles.opening}>
          <h1>{miller.headline}</h1>
          <p className={styles.deck}>
            {miller.deck}
          </p>
          <Byline author="Miro Cernetig" interview>
            <strong>CityAge Orbit</strong>
            <span>Washington, D.C.</span>
            <time dateTime="2026-02-09">9 February 2026</time>
          </Byline>
        </header>
        <div className={styles.reading}>
          <figure className="mb-12">
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
              <Image
                src={LIFTOFF_PHOTO}
                alt="SpaceX Starship SN8 on the launch stand"
                fill
                sizes="(max-width: 768px) 92vw, 720px"
                className="object-cover"
              />
            </div>
            <figcaption>
              SpaceX Starship SN8. Photograph:{' '}
              <a href={LIFTOFF_PHOTO_CREDIT.url} target="_blank" rel="noopener" className="underline hover:text-black">
                {LIFTOFF_PHOTO_CREDIT.name}
              </a>{' '}
              /{' '}
              <a href="https://unsplash.com/?utm_source=cityage&utm_medium=referral" target="_blank" rel="noopener" className="underline hover:text-black">
                Unsplash
              </a>
              , used under the Unsplash License.
            </figcaption>
          </figure>

          <blockquote className="border-y py-6">
            <p className="italic">
              Commercial space, once viewed negatively, is now mainstream.
            </p>
          </blockquote>

          <div className="space-y-8">
            {exchanges.map((turn) => (
              <div key={turn.q} className={styles.exchange}>
                <p className={styles.question}>
                  {turn.q}
                </p>
                {turn.a.split('\n\n').map((paragraph) => (
                  <p key={paragraph} className="mb-4">{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
          <p className={styles.source}>This interview took place ahead of CityAge Orbit in Washington, D.C. It has been edited for length and clarity.</p>
        </div>
      </article>

      <MagazineFooter />
    </Reader>
  )
}

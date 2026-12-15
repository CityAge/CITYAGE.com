import { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import { Byline } from '@/components/retrofuture/byline'
import styles from '@/components/retrofuture/reader.module.css'
import { MagazineFooter } from '@/components/magazine-footer'
import Image from '@/components/site-image'
import { LIFTOFF_PHOTO, LIFTOFF_PHOTO_CREDIT } from '@/components/lead-liftoff'

export const metadata: Metadata = {
  title: 'Space: commercialization is rocketing ahead under U.S. President Donald Trump — CityAge',
  description:
    'Charles Miller, who spoke at CityAge Orbit in Washington, on the commercialization of space.',
  alternates: { canonical: '/frontiers/the-inflection-point-was-real' },
}

const EXCHANGES = [
  {
    q: 'You’ve been working in commercial space for a long time. How has the perception of the industry changed?',
    a: 'Commercial space, once viewed negatively, is now mainstream. I’ve been involved in turning the “ship of state” toward commercialization for 40 years. Earlier space entrepreneurs failed because NASA had a monopoly and investors were reluctant to compete against the government. It took several decades to reach the “new space age,” an era I was critically involved in, which is now characterized by significant money, innovation, and change.',
  },
  {
    q: 'I see parallels between the current developments in space and the discovery of the “new world” — that state-sponsored exploration eventually leads to capitalist involvement, such as the East India Company and the Hudson’s Bay Company, which establish trade routes and exploit resources. Are we seeing that same transition now?',
    a: 'We are. That’s exactly the transition we’ve been working on for 40 years — moving from government monopoly to commercial involvement.',
  },
  {
    q: 'Our upcoming space event stems from encounters like one with Space Tango. This isn’t just an event but the beginning of a campaign to bring leaders together in a multi-disciplinary setting. At CityAge, we’re trying to link looking up at space opportunities with looking down at opportunities on Earth.',
    a: 'That’s important work. These connections are crucial to understanding the full scope of what’s happening.',
  },
] as const

export default function MillerInterviewPage() {
  return (
    <Reader>

      <article>
        <header className={styles.opening}>
          <h1>Space: commercialization is rocketing ahead under U.S. President Donald Trump</h1>
          <p className={styles.deck}>
            Charles Miller, who spoke at CityAge Orbit in Washington, on the commercialization of space.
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
            {EXCHANGES.map((turn) => (
              <div key={turn.q} className={styles.exchange}>
                <p className={styles.question}>
                  {turn.q}
                </p>
                <p>
                  {turn.a}
                </p>
              </div>
            ))}
          </div>
          <p className={styles.source}>Two Per Cent · As spoken.</p>
        </div>
      </article>

      <MagazineFooter />
    </Reader>
  )
}

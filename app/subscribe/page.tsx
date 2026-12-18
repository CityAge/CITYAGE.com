import { Metadata } from 'next'
import Link from 'next/link'
import { Reader } from '@/components/retrofuture/reader'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'
import { MagazineFooter } from '@/components/magazine-footer'
import { SubscribeForm } from './subscribe-form'
import { MAGAZINE_LETTER_EMBED_SRC } from '@/lib/beehiiv'

export const metadata: Metadata = {
  title: 'Subscribe — CityAge',
  description: 'The Urban Planet is CityAge\u2019s Sunday letter on the people, money and ideas moving through the two per cent of Earth where the future gets decided.',
  alternates: { canonical: '/subscribe' },
}

export default function SubscribePage() {
  return (
    <Reader>
      <main>
        <header className={r.opening}>
          <h1>The <i>Letter.</i></h1>
          <p className={r.deck}>CityAge: Intelligence for the Urban Planet.</p>
        </header>
        <article className={r.reading + ' ' + s.copy}>
          <p>The Urban Planet arrives every Sunday morning — the people, money, and ideas moving through the two per cent of the planet where the future gets decided. A five-minute read for 18,000 leaders who build cities.
              No spam, no selling your address. Unsubscribe anytime.</p>
          {!process.env.BEEHIIV_API_KEY && (
            <p>
              <a href={MAGAZINE_LETTER_EMBED_SRC} rel="noreferrer">Subscribe directly on Beehiiv ↗</a>
              {' '}or leave a request below and tell us what interests you.
            </p>
          )}
          <div className={s.panel}><SubscribeForm connected={Boolean(process.env.BEEHIIV_API_KEY)} /></div>
          <p><Link href="/privacy">Privacy</Link></p>
        </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

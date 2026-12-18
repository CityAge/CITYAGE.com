import { Metadata } from 'next'
import Link from 'next/link'
import { Reader } from '@/components/retrofuture/reader'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'
import { MagazineFooter } from '@/components/magazine-footer'
import { SubscribeForm } from './subscribe-form'

export const metadata: Metadata = {
  title: 'Subscribe — CityAge',
  description: 'The Urban Planet is CityAge\u2019s letter on the people, money and ideas moving through the two per cent of Earth where the future gets decided.',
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
          <p>Sign up for The Urban Planet, CityAge’s letter on the people, money and ideas shaping our cities. A five-minute read for 18,000 leaders who build cities.
              No spam, no selling your address. Unsubscribe anytime.</p>
          <div className={s.panel}><SubscribeForm /></div>
          <p><Link href="/privacy">Privacy</Link></p>
        </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

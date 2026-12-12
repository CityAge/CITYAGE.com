import { Metadata } from 'next'
import Link from 'next/link'
import { MagazineHeader } from '@/components/magazine-header'
import { MagazineFooter } from '@/components/magazine-footer'
import { SubscribeForm } from './subscribe-form'

export const metadata: Metadata = {
  title: 'Subscribe — CityAge',
  description: 'The Urban Planet is CityAge\u2019s Sunday letter on the people, money and ideas moving through the two per cent of Earth where the future gets decided.',
  alternates: { canonical: '/subscribe' },
}

export default function SubscribePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0A]">
      <MagazineHeader />

      <main className="flex-grow bg-[#111111] text-[#F2EEE4]">
        <article className="pt-16 md:pt-24 pb-24 md:pb-36">
          <div className="max-w-[640px] mx-auto px-6">
            <h1 className="type-title tracking-tight text-[#F2EEE4] mb-6">
              The letter.
            </h1>
            <p className="type-body text-[#F2EEE4] mb-12">
              CityAge: Intelligence for the Urban Planet.
              The Urban Planet arrives every Sunday morning — the people, money, and ideas moving through the two per cent of the planet where the future gets decided. A five-minute read for 18,000 leaders who build cities.
              No spam, no selling your address. Unsubscribe anytime.
            </p>

            <SubscribeForm />

            <p className="mt-10">
              <Link
                href="/privacy"
                className="font-serif text-[16px] text-[#F2EEE4]/70 underline underline-offset-4 decoration-[#F2EEE4]/45 hover:text-[#C5A059] hover:decoration-[#C5A059] transition-colors"
              >
                Privacy
              </Link>
            </p>
          </div>
        </article>
      </main>

      <MagazineFooter />
    </div>
  )
}

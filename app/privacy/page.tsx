import type { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'
import { MagazineFooter } from '@/components/magazine-footer'

export const metadata: Metadata = {
  title: 'Privacy Policy — CityAge',
  description: 'How CityAge collects, uses and protects personal information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPolicy() {
  return (
    <Reader>
      <main>
        <header className={r.opening}>
          <h1>Privacy Policy</h1>
        </header>
        <article className={r.reading + ' ' + s.copy}>
          <div>
          <p>
            <strong>Effective September 25, 2026</strong>
          </p>

          <p>
            Your privacy matters. Here is our policy in plain language.
          </p>

          <h2>What we collect</h2>

          <p>
            If you subscribe to our newsletter, we collect your email address. If you write to us, we collect your name, email address, and your message. Like most websites, we also receive basic technical information — your browser type and which pages you visit.
          </p>

          <h2>What we do with it</h2>

          <p>
            We use your email to send you what you signed up for. We use your messages to reply to you. We use technical information to keep the site running and secure, and to count visits so we know which stories people read (through Google Analytics and Vercel Analytics). That is all.
          </p>

          <h2>What we never do</h2>

          <p>
            We do not sell your personal information to anyone, for any reason. We do not share it with third parties, except the services we need to operate this website (such as hosting, email delivery and visit counting) — and they may only use it to do their job.
          </p>

          <h2>Your rights, everywhere</h2>

          <p>
            Whether you are in Europe, California, Canada, or anywhere else: you can ask us what information we hold about you, correct it, or have it deleted. Email <a href="mailto:info@cityage.com">info@cityage.com</a> and we will take care of it.
          </p>

          <h2>Questions?</h2>

          <p>
            Write to <a href="mailto:info@cityage.com">info@cityage.com</a> — CityAge Media, Vancouver, BC.
          </p>
        </div>

        <div>
          <p>
            CityAge Media · Vancouver, BC · <a href="mailto:info@cityage.com">info@cityage.com</a>
          </p>
        </div>
                </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

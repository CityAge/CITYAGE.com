import { Reader } from '@/components/retrofuture/reader'
import { MagazineFooter } from '@/components/magazine-footer'
import styles from '@/components/retrofuture/reader.module.css'
import s from '../house.module.css'
import Image from '@/components/site-image'
import { NoteForm } from '@/components/note-form'

export const metadata = {
  title: 'How CityAge uses AI — CityAge',
  description: 'How CityAge uses AI tools directed by human insight, intuition, and decades of editorial experience to produce original intelligence journalism.',
  alternates: { canonical: '/ai-policy' },
}

export default function AIPolicy() {
  return (
    <Reader>
      <main>
        <header className={styles.opening}>
          <h1>How CityAge Uses <i>AI</i></h1>
          <p className={styles.deck}>People decide which stories we pursue, how we tell them and what we publish. We use AI throughout that work.</p>
        </header>
        <article className={styles.reading + ' ' + s.copy}>
          <div className={s.brand}>
            <Image src="/the-human-touch.png" width={1800} height={600} alt="thehumantouch.ai — Expanding human possibility in the age of superintelligence" unoptimized priority />
          </div>
          <section>
          <h2>In the Newsroom</h2>
          <p>We use AI to research stories, analyse data, draft text and create illustrations. Our journalism is original. A person directs the work and approves every piece before it appears on CityAge.</p>
          </section>
          <section>
          <h2>Credit Where It’s Due</h2>
          <p>We respect copyright and paywalls. Whenever possible, we link to the original work so you can read it and see who reported, researched or created it.</p>
          </section>
          <section>
          <h2>Corrections</h2>
          <p>When we get something wrong, we correct it as quickly as we can. If you spot an error, write to <a href="mailto:info@cityage.com">info@cityage.com</a>.</p>
          </section>
          <section>
          <h2>Write for CityAge</h2>
          <p>Have an idea for an article or a special report? We welcome pitches from new and returning contributors.</p>
          <details>
              <summary>Send us a note</summary>
              <div className={s.note}>
                <NoteForm source="ai-policy" subject="contributing a story or idea" tone="light" />
              </div>
            </details>
          </section>
        </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

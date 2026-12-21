import type { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'
import { MagazineFooter } from '@/components/magazine-footer'
import { NoteForm, type Subject } from '@/components/note-form'

export const metadata: Metadata = {
  title: 'Contact — CityAge',
  description: 'Write to CityAge about sponsoring a forum, speaking, the Studio, press or contributing a story. Every note is read by Miro Cernetig.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string | string[] }>
}) {
  const { subject } = await searchParams
  // ?subject= presets for links elsewhere on the site.
  const PRESETS: Record<string, Subject> = {
    contribute: 'contributing a story or idea',
    studio: 'the Studio',
    sponsoring: 'sponsoring',
    'next-west': 'The Next West',
  }
  const selectedSubject = typeof subject === 'string' ? PRESETS[subject] : undefined
  return (
    <Reader>
      <main>
        <header className={r.opening}>
          <h1>Write to us.</h1>
          <p className={r.deck}>Vancouver · Ottawa · Washington.</p>
        </header>
        <article className={r.reading + ' ' + s.copy}>
          <p>Every note is read by Miro Cernetig.</p>
          <div className={s.panel}>
            <NoteForm source="contact" subject={selectedSubject} tone="dark" />
          </div>
        </article>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

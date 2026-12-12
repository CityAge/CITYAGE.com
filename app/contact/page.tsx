import type { Metadata } from 'next'
import { MagazineHeader } from '@/components/magazine-header'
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
    <div className="min-h-screen flex flex-col bg-[#0B0B0A]">
      <MagazineHeader />

      <main className="flex-grow bg-[#111111] text-[#F2EEE4]">
        <div className="relative max-w-[640px] mx-auto px-6 py-16 md:py-24">
          <span className="type-kicker block mb-5">Contact</span>
          <h1 className="type-lead-h text-white mb-4">Write to us.</h1>
          <p className="type-deck text-[#F2EEE4]/85 mb-3">Vancouver · Ottawa · Washington.</p>
          <p className="type-body text-[#F2EEE4] mb-12">
            Every note is read by Miro Cernetig.
          </p>

          <NoteForm source="contact" subject={selectedSubject} tone="dark" />
        </div>
      </main>

      <MagazineFooter />
    </div>
  )
}

import type { CSSProperties } from 'react'
import { Headline } from '@/components/retrofuture/headline'
import type { NorthernPerson } from '@/lib/northern'
import s from './event.module.css'

/** One card plus its gap; the loop travels exactly one copy of the row. */
const STEP = 236
const PX_PER_SEC = 26
/** Wide enough for the 1320px column and one full loop. */
const WIDEST = 1400

/**
 * The depth of the room, not a speakers list (Miro, 24 Dec 2026): a slow moving row of people.
 * A plain grey box stands in until a picture arrives. Each card opens the person's LinkedIn page once we have it.
 */
export function PeopleReel({ heading, people }: { heading: string | null; people: NorthernPerson[] }) {
  if (people.length === 0) return null
  const loop = people.length * STEP
  const copies = Math.max(2, Math.ceil(WIDEST / loop) + 1)
  const credits = [...new Set(people.map(person => person.image_url && person.source_name).filter(Boolean))]
  return (
    <section className={s.room} aria-labelledby="room">
      <h2 id="room"><Headline text={heading ?? 'Leaders Building *the Democratic North*'} /></h2>
      <div className={s.reel}>
        <ul style={{ '--loop': `${loop}px`, '--time': `${loop / PX_PER_SEC}s` } as CSSProperties}>
          {Array.from({ length: copies }, () => people).flat().map((person, i) => {
            const copy = i >= people.length
            const photo = person.image_url
            const card = (
              <>
                <span className={s.shot}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {photo && <img src={photo} alt="" width={220} height={260} />}
                </span>
                <strong>{person.headline}</strong>
                {person.line && <small>{person.line}</small>}
              </>
            )
            return (
              <li key={`${person.id}-${i}`} className={copy ? s.copy : undefined} aria-hidden={copy || undefined}>
                {person.source_url
                  ? <a href={person.source_url} target="_blank" rel="noopener" tabIndex={copy ? -1 : undefined}>{card}</a>
                  : card}
              </li>
            )
          })}
        </ul>
      </div>
      {credits.length > 0 && <p className={s.credit}>Photos: {credits.join(', ')}</p>}
    </section>
  )
}

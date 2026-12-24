import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Headline } from '@/components/retrofuture/headline'
import { fetchEventPage } from '@/lib/event-pages'
import { fetchNorthernFront, northernToday, type NorthernItem } from '@/lib/northern'
import { JoinForm } from './join-form'
import s from './ottawa/event.module.css'
import h from './hub.module.css'

/**
 * The Northern Century front page: three columns of words for people in a hurry.
 * The name and tagline come from the `event_pages` row northern-century; every
 * headline, tender and person is a row in `northern_items`. Only the layout is code.
 */
const SLUG = 'northern-century'
/** The newest headlines run down the left with a line each; the rest run as headlines only, in the middle. */
const PULSE_LEFT = 7
const EVENT = 'northern-century/ottawa'
export const revalidate = 60

const plain = (text: string | null | undefined) => (text ?? '').replace(/\*/g, '')
const MONTHS = ['Jan.', 'Feb.', 'March', 'April', 'May', 'June', 'July', 'Aug.', 'Sept.', 'Oct.', 'Nov.', 'Dec.']
const day = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`
const daysTo = (iso: string, from: string) => Math.round((Date.parse(iso) - Date.parse(from)) / 86_400_000)
const outside = (url: string | null) => (url?.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchEventPage(SLUG)
  const title = plain(page?.name) || 'The Northern Century'
  return { title, description: plain(page?.subtitle), alternates: { canonical: `/${SLUG}` }, openGraph: { title, images: ['/northern-century-ottawa-hero.jpg'] } }
}

function Story({ item }: { item: NorthernItem }) {
  return (
    <a href={item.source_url ?? undefined}>
      {item.pillar && <p className={`${h.cap} ${h.sky}`}>{item.pillar}</p>}
      <h3>{item.headline}</h3>
      {item.line && <p>{item.line}</p>}
    </a>
  )
}

export default async function NorthernCentury() {
  const [page, event, front] = await Promise.all([fetchEventPage(SLUG), fetchEventPage(EVENT), fetchNorthernFront()])
  if (!page) notFound()
  const { note, lead, stories, pulse, tenders, next, people } = front
  const today = northernToday()
  const weekday = new Date(`${today}T12:00:00Z`).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' })

  return (
    <div className={s.page}>
      <div className={h.sheet}>
        <div className={`${h.top} ${h.cap}`}>
          <Link href="/">From CityAge</Link>
          <time dateTime={today}>{weekday}, {day(today)}, {today.slice(0, 4)}</time>
        </div>
        <header className={h.mast}>
          <h1><Headline text={page.name} /></h1>
          {page.subtitle && <p><Headline text={page.subtitle} /></p>}
        </header>

        <main>
          <div className={h.cols}>
            <section className={h.pulse} aria-labelledby="pulse">
              <h2 className={h.title} id="pulse">Pulse</h2>
              <ul className={h.list}>
                {pulse.slice(0, PULSE_LEFT).map(item => (
                  <li key={item.id}>
                    <a href={item.source_url ?? undefined} {...outside(item.source_url)}>
                      <p className={`${h.cap} ${h.sky}`}>{[item.happened_on && day(item.happened_on), item.pillar].filter(Boolean).join(' · ')}</p>
                      <h3>{item.headline}</h3>
                      {item.line && <p className={h.why}>{item.line}</p>}
                      {item.source_name && <p className={h.via}>via {item.source_name} ↗</p>}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <div className={h.main}>
              <div className={h.front}>
                {lead && (
                  <a className={h.lead} href={lead.source_url ?? undefined}>
                    {lead.pillar && <p className={`${h.cap} ${h.sky}`}>{lead.pillar}</p>}
                    <h2>{lead.headline}</h2>
                    {lead.line && <p className={h.deck}>{lead.line}</p>}
                  </a>
                )}
                {note && (
                  <aside className={h.note}>
                    <p>{note.headline}</p>
                    {note.source_name && <div className={h.cap}>{note.source_name}</div>}
                  </aside>
                )}
              </div>
              {stories.length > 0 && <section className={h.stories} aria-label="From CityAge">{stories.map(item => <Story key={item.id} item={item} />)}</section>}
              {pulse.length > PULSE_LEFT && (
                <section className={h.more} aria-labelledby="more">
                  <h2 className={h.title} id="more">More from the North</h2>
                  <ul>
                    {pulse.slice(PULSE_LEFT).map(item => (
                      <li key={item.id}>
                        <a href={item.source_url ?? undefined} {...outside(item.source_url)}>
                          <h3>{item.headline}</h3>
                          <p className={h.via}>{[item.happened_on && day(item.happened_on), item.source_name].filter(Boolean).join(' · ')} ↗</p>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <div className={h.right}>
              {tenders.length > 0 && <>
                <h2 className={h.title}>Open tenders</h2>
                <ul className={h.list}>
                  {tenders.map(item => (
                    <li key={item.id}>
                      <a href={item.source_url ?? undefined} {...outside(item.source_url)}>
                        <p className={`${h.cap} ${h.sky}`}>{item.pillar}</p>
                        <h3>{item.headline}</h3>
                        <p className={h.facts}>
                          <span>{item.value_text}</span>
                          <span className={daysTo(item.closes_on!, today) <= 7 ? h.soon : undefined}>Closes {day(item.closes_on!)}</span>
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              </>}
              {next.length > 0 && <>
                <h2 className={h.title}>Coming next</h2>
                <ul className={h.list}>
                  {next.map(item => (
                    <li key={item.id}>
                      <a href={item.source_url ?? undefined} {...outside(item.source_url)}>
                        <h3>{item.headline}</h3>
                        <p className={h.facts}><span>{item.value_text}</span><span>{item.pillar}</span></p>
                      </a>
                    </li>
                  ))}
                </ul>
              </>}
              <p className={h.fine}>Always confirm dates and terms on the official notice.</p>
              {event?.event_date && (
                <section className={h.room} aria-labelledby="room">
                  <p className={`${h.cap} ${h.sky}`}>The room</p>
                  <h2 id="room">{event.city}, {day(event.event_date)}</h2>
                  {event.venue && <p>{event.venue}</p>}
                  <Link className={h.button} href={`/${EVENT}`}>Request your invitation</Link>
                </section>
              )}
            </div>
          </div>

          {people.length > 0 && (
            <section className={h.people} aria-labelledby="people">
              <h2 id="people"><Headline text={page.speakers_note ?? 'The network'} /></h2>
              <ul>
                {people.map(person => <li key={person.id}><strong>{person.source_url ? <a href={person.source_url} {...outside(person.source_url)}>{person.headline}</a> : person.headline}</strong>{person.line && <small>{person.line}</small>}</li>)}
              </ul>
            </section>
          )}

          <section className={h.join} id="join" aria-labelledby="join-heading">
            <div>
              <h2 id="join-heading"><Headline text={page.request_heading ?? 'Follow *the North*'} /></h2>
              {page.request_text && <p>{page.request_text}</p>}
            </div>
            <JoinForm />
          </section>
        </main>

        <footer className={h.foot}>
          <p>The Northern Century is published by CityAge. Miro Cernetig, Publisher.</p>
          <nav aria-label="Footer"><Link href="/">CityAge</Link><Link href="/contact">Contact</Link><Link href="/ai-policy">AI policy</Link><Link href="/privacy">Privacy</Link></nav>
        </footer>
      </div>
    </div>
  )
}

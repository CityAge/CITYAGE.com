import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Headline } from '@/components/retrofuture/headline'
import { fetchEventPage, fetchFranchiseFeed, fetchSpeakerSlots, type EventPage, type SpeakerSlot } from '@/lib/event-pages'
import { RequestForm } from './request-form'
import s from './event.module.css'

/**
 * The Northern Century, Ottawa. Everything on this page comes from Supabase:
 * the `event_pages` row (slug northern-century/ottawa), its `event_speakers` slots,
 * and the newest stories tagged with the page's franchise. Only the layout is code.
 */
const SLUG = 'northern-century/ottawa'
/** The speakers section stays hidden until this many people are confirmed (Miro, 21 Dec 2026). */
const MIN_SPEAKERS = 3
export const revalidate = 60

const plain = (text: string | null | undefined) => (text ?? '').replace(/\*/g, '')

function longDate(iso: string | null) {
  if (!iso) return null
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}
function shortDate(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}
function hours(page: EventPage) {
  return page.starts_at && page.ends_at ? `${page.starts_at}–${page.ends_at}` : page.starts_at ?? ''
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchEventPage(SLUG)
  if (!page) return { title: 'The Northern Century | CityAge' }
  const when = [page.city, longDate(page.event_date)].filter(Boolean).join(', ')
  const title = `${plain(page.name)}: ${when} | CityAge`
  const description = [plain(page.subtitle), page.venue && `${page.venue}, ${when}${page.starts_at ? `, ${page.starts_at} to ${page.ends_at}` : ''}.`].filter(Boolean).join(' ')
  return {
    title,
    description,
    alternates: { canonical: `/${SLUG}` },
    openGraph: { title, description, images: page.hero_image ? [{ url: page.hero_image }] : undefined },
  }
}

function Face({ slot }: { slot: SpeakerSlot }) {
  const person = slot.confirmed ? slot.speaker : null
  const photo = person?.headshot_url || person?.photo_url
  return (
    <div className={s.face}>
      {photo
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={photo} alt="" loading="lazy" width={88} height={88} />
        : <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="4.2" /><path d="M3.5 21c.9-4.2 4.3-6.6 8.5-6.6s7.6 2.4 8.5 6.6z" /></svg>}
    </div>
  )
}

export default async function NorthernCenturyOttawa() {
  const page = await fetchEventPage(SLUG)
  if (!page) notFound()
  const [slots, feed] = await Promise.all([fetchSpeakerSlots(page.id), fetchFranchiseFeed(page.franchise)])
  const date = longDate(page.event_date)
  const confirmed = slots.filter(slot => slot.confirmed && slot.speaker)

  return (
    <div className={s.page}>
      <div className={s.wrap}>
        <header className={s.top}>
          <Link href="/" aria-label="CityAge home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-ca-white.png" alt="CityAge" width={120} height={22} />
          </Link>
          <a className={`${s.button} ${s.small}`} href="#request">Request your invitation</a>
        </header>

        <main>
          <section className={s.opening}>
            <div>
              {page.kicker && <p className={s.label}>{page.kicker}</p>}
              <h1><Headline text={page.name} /></h1>
              {page.subtitle && <p className={s.subtitle}>{page.subtitle}</p>}
            </div>
            <div>
              {page.intro && <p className={s.intro}>{page.intro}</p>}
              <div className={s.cta}>
                <a className={s.button} href="#request">Request your invitation</a>
                {page.seats_note && <span className={s.quiet}>{page.seats_note}</span>}
              </div>
            </div>
          </section>

          {page.hero_image && (
            // A fixed image for this page (Miro, 20 Dec 2026): it stays, so it lives with the code.
            // eslint-disable-next-line @next/next/no-img-element
            <img className={s.hero} src={page.hero_image} alt={page.hero_alt ?? ''} width={1672} height={616} fetchPriority="high" />
          )}

          <dl className={s.details}>
            {date && <div><dt>Date</dt><dd>{date}{hours(page) && <> · <span className={s.hours}>{hours(page)}</span></>}</dd></div>}
            {page.venue && <div><dt>Venue</dt><dd>{page.venue}</dd></div>}
            {page.city && <div><dt>City</dt><dd>{page.city}</dd></div>}
            {page.attendance && <div><dt>Attendance</dt><dd>{page.attendance}</dd></div>}
          </dl>

          {(page.quote || page.thesis) && (
            <section className={s.band}>
              {page.quote && <p className={s.quote}>“<Headline text={page.quote} />”</p>}
              {page.thesis && <p className={s.thesis}>{page.thesis}</p>}
            </section>
          )}

          {page.themes.length > 0 && (
            <section className={s.band} aria-labelledby="themes">
              <div className={s.head}><h2 id="themes">The <em>themes</em></h2></div>
              <ol className={s.themes}>
                {page.themes.map(theme => (
                  <li key={theme.title}><h3>{theme.title}</h3><p>{theme.text}</p></li>
                ))}
              </ol>
            </section>
          )}

          {feed.length > 0 && (
            <section className={s.band} aria-labelledby="latest">
              <div className={s.head}>
                <h2 id="latest">Latest from <em>the North</em></h2>
              </div>
              <div className={feed.length < 3 ? `${s.feed} ${s.few}` : s.feed}>
                {feed.map(story => {
                  const art = story.art_url ?? story.image_url
                  const fullDeck = story.deck?.trim()
                  const deck = fullDeck && fullDeck.length <= 160 ? fullDeck : story.summary?.trim() || fullDeck
                  return (
                    <article key={story.id}>
                      <a href={story.href}>
                        {art
                          // eslint-disable-next-line @next/next/no-img-element
                          ? <img className={s.thumb} src={art} alt={story.art_url ? story.art_alt ?? '' : ''} loading="lazy"
                              style={story.art_position ? { objectPosition: story.art_position } : undefined} />
                          : <span className={s.thumb} />}
                        <p className={s.feedMeta}>{shortDate(story.published_at)} · {story.vertical}</p>
                        <h3>{story.display_headline || story.headline}</h3>
                        {deck && <p className={s.feedDeck}>{deck}</p>}
                        {story.author && <p className={s.byline}>{story.author}</p>}
                      </a>
                    </article>
                  )
                })}
              </div>
            </section>
          )}

          {confirmed.length >= MIN_SPEAKERS && (
            <section className={s.band} aria-labelledby="speakers">
              <div className={s.head}>
                <h2 id="speakers">Who’s building <em>the North</em></h2>
                {page.speakers_note && <span className={s.quiet}>{page.speakers_note}</span>}
              </div>
              <ul className={s.speakers}>
                {confirmed.map(slot => {
                  const person = slot.confirmed ? slot.speaker : null
                  return (
                    <li key={slot.id}>
                      <Face slot={slot} />
                      <h3>{person?.name ?? 'To be announced'}</h3>
                      <p>{person ? [person.title, person.organisation].filter(Boolean).join(' · ') : [slot.role, slot.organisation].filter(Boolean).join(' · ')}</p>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {page.programme.length > 0 && (
            <section className={s.band} aria-labelledby="programme">
              <div className={s.head}>
                <h2 id="programme">The <em>programme</em></h2>
                {page.programme_note && <span className={s.quiet}>{page.programme_note}</span>}
              </div>
              <ol className={s.programme}>
                {page.programme.map(session => (
                  <li key={`${session.time}-${session.title}`}>
                    <time>{session.time}</time>
                    <div><h3>{session.title}</h3>{session.note && <p>{session.note}</p>}</div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className={s.band} id="request" aria-labelledby="request-heading">
            <div className={s.request}>
              <div>
                {page.seats_note && <p className={s.label}>{page.seats_note}</p>}
                <h2 id="request-heading"><Headline text={page.request_heading ?? 'Request your *invitation*'} /></h2>
                {page.request_text && <p>{page.request_text}</p>}
              </div>
              <RequestForm source={SLUG} />
            </div>
          </section>
        </main>

        <footer className={s.foot}>
          <Link href="/" aria-label="CityAge home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-ca-white.png" alt="CityAge" width={110} height={20} />
          </Link>
          <p>{plain(page.name)} is presented by CityAge{page.city && ` · ${page.city}`}{date && `, ${date}`}{hours(page) && ` · ${page.starts_at} to ${page.ends_at}`}</p>
        </footer>
      </div>
    </div>
  )
}

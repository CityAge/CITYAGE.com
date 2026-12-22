import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Image from '@/components/site-image'
import { LOGO_WHITE } from '@/components/magazine-header-chrome'
import { MagazineFooter } from '@/components/magazine-footer'
import home from '@/components/retrofuture/home.module.css'
import { Headline } from '@/components/retrofuture/headline'
import { fetchEventPage, fetchFranchiseFeed, fetchNorthernProjects, type FeedStory, type NorthernProject } from '@/lib/event-pages'
import { JoinForm } from './join-form'
import s from './ottawa/event.module.css'
import h from './hub.module.css'

/**
 * The Northern Century hub: the campaign's front page, with the Ottawa event as one part of it.
 * Words and the three pillars come from the `event_pages` row (slug northern-century), stories from
 * `magazine` (same franchise), projects from `northern_projects`. Only the layout is code.
 */
const SLUG = 'northern-century'
const EVENT = 'northern-century/ottawa'
export const revalidate = 60

const plain = (text: string | null | undefined) => (text ?? '').replace(/\*/g, '')
const shortDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : ''
const status = (value: string | null) => (value ?? '').replace(/_/g, ' ')

export async function generateMetadata(): Promise<Metadata> {
  const page = await fetchEventPage(SLUG)
  const title = `${plain(page?.name) || 'The Northern Century'} | CityAge`
  return { title, description: plain(page?.subtitle), alternates: { canonical: `/${SLUG}` }, openGraph: { title, images: ['/northern-century-ottawa-hero.jpg'] } }
}

const storyArt = (story: FeedStory) => story.art_url ?? story.image_url
const storyDeck = (story: FeedStory) => {
  const deck = story.deck?.trim()
  return deck && deck.length <= 200 ? deck : story.summary?.trim() || deck
}

export default async function NorthernCentury() {
  const page = await fetchEventPage(SLUG)
  if (!page) notFound()
  const [event, stories, projects] = await Promise.all([fetchEventPage(EVENT), fetchFranchiseFeed(page.franchise, 5), fetchNorthernProjects()])
  const [lead, ...rest] = stories
  const bySlug = new Map(projects.map(project => [project.slug, project]))
  const day = event?.event_date && new Date(`${event.event_date}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })
  const when = [event?.city, day].filter(Boolean).join(', ')

  return (
    <div className={home.page}>
      <div className={s.page}>
        <div className={home.dock}>
          <nav className={`${home.bar} ${s.bar}`} aria-label="Main">
            <Link href="/"><span className={s.back} aria-hidden="true">⟵</span>Front page</Link>
            <a className={home.subscribe} href="#join">Join the list</a>
          </nav>
        </div>
        <header className={`${home.mast} ${s.mast}`}>
          <div className={home.mark}>
            <Link href="/" aria-label="CityAge home"><Image src={LOGO_WHITE} alt="CityAge" width={517} height={119} unoptimized loading="eager" /></Link>
          </div>
          <p>Intelligence for The Urban Planet</p>
        </header>

        <main>
          <h1 className={h.srOnly}>{plain(page.name)}</h1>
          <div className={h.arc}>
            <picture>
              <source media="(max-width: 720px)" srcSet="/northern-century-arc-phone.webp" width={500} height={330} />
              { }
              <img src="/northern-century-arc.webp" alt="The curve of the Earth over the Arctic, from Canada’s islands and Greenland to Norway, with the sun on the horizon" width={1344} height={420} fetchPriority="high" />
            </picture>
            <svg className={h.wide} viewBox="0 0 1344 420" fontFamily="Newsreader, Georgia, serif">
              <defs>
                <path id="nc-title" d="M56.3,316.2 A1162,1162 0 0 1 1287.7,316.2" />
                <path id="nc-date" d="M56.3,316.2 A1162,1162 0 0 1 1287.7,316.2" />
              </defs>
              <text aria-hidden="true" fontSize="84" fontWeight="460" letterSpacing="-1.6" fill="#fcfbf7" textAnchor="middle">
                <textPath href="#nc-title" startOffset="50%"><Headline2 text={page.name} /></textPath>
              </text>
              {event && <>
                <text aria-hidden="true" fontSize="13" fontWeight="600" letterSpacing="1.4" fill="#a5e6f6" textAnchor="middle" fontFamily="'CityAge Space', Arial, sans-serif">
                  <textPath href="#nc-date" startOffset="12.5%">{when.toUpperCase()}</textPath>
                </text>
                <a className={h.sun} href={`/${EVENT}#request`} aria-label="Request your invitation to the Ottawa event">
                  <circle cx="1165.5" cy="217.1" r="62" fill="transparent" />
                  <text fontSize="13" fontWeight="700" letterSpacing=".7" fill="#0b0b0a" textAnchor="middle" fontFamily="'CityAge Space', Arial, sans-serif">
                    <tspan x="1165.5" y="199">REQUEST</tspan><tspan x="1165.5" y="215">YOUR</tspan><tspan x="1165.5" y="231">INVITATION</tspan>
                  </text>
                </a>
              </>}
            </svg>
            <svg className={h.phone} viewBox="0 0 500 330" fontFamily="Newsreader, Georgia, serif" aria-hidden="true">
              <text fontSize="76" fontWeight="450" letterSpacing="-2.6" fill="#fcfbf7" textAnchor="middle">
                <tspan x="250" y="70">The Northern</tspan><tspan x="250" y="140" fontStyle="italic">Century</tspan>
              </text>
            </svg>
          </div>

          <section className={h.promise} aria-label="The campaign">
            {page.subtitle && <p><Headline text={page.subtitle} /></p>}
            {page.intro && <p>{page.intro}</p>}
          </section>

          <div className={s.wrap}>
            {lead && (
              <section className={s.band} aria-labelledby="latest">
                <div className={s.head}><h2 id="latest">Latest from <em>the North</em></h2></div>
                <article className={h.lead}>
                  <a href={lead.href}>
                    {storyArt(lead) && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={storyArt(lead)!} alt={lead.art_url ? lead.art_alt ?? '' : ''} style={lead.art_position ? { objectPosition: lead.art_position } : undefined} />
                    )}
                    <div>
                      <p className={h.meta}>{shortDate(lead.published_at)} · {lead.vertical}</p>
                      <h3>{lead.display_headline || lead.headline}</h3>
                      {storyDeck(lead) && <p className={h.deck}>{storyDeck(lead)}</p>}
                      {lead.author && <p className={h.author}>{lead.author}</p>}
                    </div>
                  </a>
                </article>
                {rest.length > 0 && (
                  <div className={`${s.feed} ${h.rest} ${rest.length < 3 ? s.few : ''}`}>
                    {rest.map(story => (
                      <article key={story.id}>
                        <a href={story.href}>
                          {storyArt(story)
                            // eslint-disable-next-line @next/next/no-img-element
                            ? <img className={s.thumb} src={storyArt(story)!} alt={story.art_url ? story.art_alt ?? '' : ''} loading="lazy" style={story.art_position ? { objectPosition: story.art_position } : undefined} />
                            : <span className={s.thumb} />}
                          <p className={s.feedMeta}>{shortDate(story.published_at)} · {story.vertical}</p>
                          <h3>{story.display_headline || story.headline}</h3>
                          {storyDeck(story) && <p className={s.feedDeck}>{storyDeck(story)}</p>}
                          {story.author && <p className={s.byline}>{story.author}</p>}
                        </a>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            {page.themes.length > 0 && (
              <section className={s.band} aria-label={page.themes.map(theme => theme.title).join(', ')}>
                <div className={h.pillars}>
                  {page.themes.map(theme => (
                    <section key={theme.title}>
                      <h2>{theme.title}</h2>
                      <p>{theme.text}</p>
                      <ul>
                        {(theme.projects ?? []).map(slug => bySlug.get(slug)).filter((p): p is NorthernProject => Boolean(p)).map(project => (
                          <li key={project.slug}>
                            <a href={project.story_url || project.source_url || undefined}>
                              <p className={h.meta}>{[project.place?.trim(), status(project.status)].filter(Boolean).join(' · ')}</p>
                              <h3>{project.name}</h3>
                              <p>{project.summary}</p>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </section>
            )}

            {event && (
              <section className={s.band} aria-labelledby="room">
                <div className={h.room}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {event.hero_image && <img src={event.hero_image} alt={event.hero_alt ?? ''} loading="lazy" />}
                  <div>
                    <p className={s.label}>The room</p>
                    <h2 id="room">{when}</h2>
                    <p className={h.text}>{[event.venue && `${event.venue}.`, plain(event.subtitle)].filter(Boolean).join(' ')}</p>
                    <Link className={s.button} href={`/${EVENT}`}>See the event</Link>
                  </div>
                </div>
              </section>
            )}

            <section className={s.band} id="join" aria-labelledby="join-heading">
              <div className={s.card}>
                <div className={h.list}>
                  <div>
                    <h2 id="join-heading"><Headline text={page.request_heading ?? 'Follow *the North*'} /></h2>
                    {page.request_text && <p>{page.request_text}</p>}
                  </div>
                  <JoinForm />
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
      <MagazineFooter />
    </div>
  )
}

/** The same *italic* rule as Headline, for words set inside an SVG. */
function Headline2({ text }: { text: string }) {
  return <>{text.split(/(\*[^*]+\*)/).map((part, i) => part.startsWith('*') ? <tspan key={i} fontStyle="italic">{part.slice(1, -1)}</tspan> : part)}</>
}

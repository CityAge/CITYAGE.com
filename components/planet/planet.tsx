import type { ReactNode } from 'react'
import { Headline } from '@/components/retrofuture/headline'
import { Globe } from '@/components/retrofuture/artwork'
import { StoryImage } from '@/components/story-image'
import { storyHref, type SectionStory } from '@/lib/magazine'
import type { EventPage } from '@/lib/event-pages'
import { degrees, PLACES } from './places'
import { Readout } from './readout'
import s from './planet.module.css'

type Stop = { href: string; title: string; by?: string | null; text?: string | null; art?: string | null; alt?: string | null }

const m = (slug: string) => `/magazine/${slug}`
const INUVIK = m('ottawa-arctic-defence-boom-open-for-business')
const CANADA = m('canada-is-in-the-global-spotlight-which-country-will-the-world-see')
const WEST = [m('iran-war-sends-borrowing-costs-surging-squeezing-city-budgets'), m('golden-domes-next-test-is-procurement'), m('q-day-by-2029-cities-must-encrypt-or-crack-open')]
const EAST = [m('get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo'), m('jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing'), m('ras-laffan-strike-cuts-17-of-qatars-lng-for-half-a-decade')]
const AUSTRALIA = m('cyclone-knocks-out-8-of-global-lng-asian-cities-now-exposed')
const CAPITAL = m('institutional-capital-floods-space-and-cities-are-why-it-matters')
const LEAD = m('controlling-the-alien-mind')
const TOKYO_ART = '/retrofuture/tokyo-ninety.webp'

function Where({ name, value }: { name: string; value: string }) {
  return <p className={s.where}><b>{value}</b><span>{name}</span></p>
}

/** A line of latitude, bent the way it would be on the globe: less and less until the equator. */
function Parallel({ name, bend }: { name: string; bend: number }) {
  const h = Math.abs(bend)
  const path = bend === 0 ? 'M0 1H1000' : bend > 0 ? `M0 1Q500 ${2 * h} 1000 1` : `M0 ${h}Q500 ${-h} 1000 ${h}`
  return (
    <div className={s.parallel} data-south={bend < 0} style={{ height: Math.max(h, 2) + 34 }}>
      <svg viewBox={`0 0 1000 ${Math.max(h, 2)}`} height={Math.max(h, 2)} preserveAspectRatio="none" aria-hidden="true"><path d={path} /></svg>
      <span>{name}</span>
    </div>
  )
}

function Card({ stop, sizes, kind }: { stop: Stop; sizes: string; kind?: 'wide' | 'flip' | 'small' }) {
  const place = PLACES[stop.href]
  return (
    <article className={`${s.card} ${kind ? s[kind] : ''}`} data-where={place ? `${degrees(place.lat)}  ${place.name}` : undefined}>
      <a href={stop.href}>
        {stop.art && <div className={s.art}><StoryImage src={stop.art} alt={stop.alt ?? ''} sizes={sizes} /></div>}
        <div>
          {place && <Where name={place.name} value={degrees(place.lat)} />}
          <h3>{stop.title}</h3>
          {stop.text && <p className={s.text}>{stop.text}</p>}
          {stop.by && <span className={s.by}>{stop.by}</span>}
        </div>
      </a>
    </article>
  )
}

/** A place CityAge has not reported from yet. Shown on previews only. */
function Open({ name, lat }: { name: string; lat: number }) {
  if (process.env.VERCEL_ENV !== 'preview') return null
  return <div className={s.open} data-where={`${degrees(lat)}  ${name}`}><Where name={name} value={degrees(lat)} /><em>Your next story</em></div>
}

function finder(stories: SectionStory[]) {
  const byHref = new Map(stories.map(story => [storyHref(story), story]))
  return (href: string): Stop | null => {
    const story = byHref.get(href)
    if (!story) return null
    return {
      href, title: story.display_headline ?? story.headline, by: story.author, text: story.summary_long,
      art: href === EAST[0] ? TOKYO_ART : story.art_url, alt: story.art_alt,
    }
  }
}

/** The day's story, whatever the subject and wherever it is. */
export function Lead({ stories }: { stories: SectionStory[] }) {
  const stop = finder(stories)(LEAD)
  if (!stop) return null
  const place = PLACES[LEAD]
  return (
    <article className={s.lead}>
      <a href={stop.href}>
        {stop.art && <div className={s.leadArt}><StoryImage src={stop.art} alt={stop.alt ?? ''} sizes="(max-width: 759px) 100vw, 56vw" priority /></div>}
        <div>
          <Where name={place.name} value={degrees(place.lat)} />
          <h2><Headline text={'Controlling\nthe *Alien Mind*'} /></h2>
          <span className={s.by}>{stop.by}</span>
        </div>
      </a>
    </article>
  )
}

/** The homepage as the planet: from orbit, south. */
export function Planet({ stories, event, stage }: { stories: SectionStory[]; event: EventPage | null; stage: ReactNode }) {
  const find = finder(stories)
  const inuvik = find(INUVIK), canada = find(CANADA), australia = find(AUSTRALIA), capital = find(CAPITAL)
  const column = (hrefs: string[]) => hrefs.map(href => find(href)).filter((stop): stop is Stop => Boolean(stop))
  return (
    <section className={s.planet} aria-labelledby="planet">
      <Readout className={s.readout} />
      <header className={s.intro}>
        <h2 id="planet">The Urban <em>Planet</em></h2>
        <p>Two per cent of the Earth, read from the top down.</p>
      </header>

      <div className={`${s.wrap} ${s.orbit}`} data-where="400 km up  Low Earth orbit">
        <Where name="Low Earth orbit" value="400 km up" />
        <Card sizes="(max-width: 759px) 100vw, 40vw" stop={{ href: '/frontiers/the-inflection-point-was-real', title: 'The Business of Leaving Earth', by: 'Miro Cernetig', art: '/retrofuture/leaving-earth.png', alt: 'A shuttle climbs above the city in vermilion and cobalt' }} />
        {capital && <Card stop={{ ...capital, text: null }} sizes="(max-width: 759px) 100vw, 30vw" />}
      </div>

      <div className={s.horizon}><StoryImage src="/northern-century-ottawa-hero.jpg" alt="The top of the Earth seen from orbit" sizes="100vw" /></div>

      <div className={s.wrap}>{inuvik && <Card stop={inuvik} kind="wide" sizes="(max-width: 759px) 100vw, 60vw" />}</div>
      <Parallel name="Arctic Circle, 66.5° N" bend={92} />
      <div className={s.wrap}>
        <Card kind="small" sizes="(max-width: 759px) 100vw, 30vw" stop={{ href: '/studio?film=best-day-ever', title: 'Best Day Ever with Douglas Coupland', by: 'CityAge Studio', text: 'A film.', art: '/retrofuture/best-day-ever.jpg', alt: 'Douglas Coupland in Best Day Ever' }} />
      </div>
      <Parallel name="The 49th parallel" bend={64} />

      <div className={`${s.wrap} ${s.ottawa}`} data-where={`${degrees(45.4)}  Ottawa`}>
        {event && <a className={s.event} href={`/${event.slug}`}>
          <div className={s.eventArt}><StoryImage src="/retrofuture/northern-watch.webp" alt="A radar dome on a snowy ridge with a wide open eye, watching a satellite pass overhead" sizes="(max-width: 759px) 100vw, 50vw" /></div>
          <div>
            <Where name="Ottawa" value={degrees(45.4)} />
            <h3><Headline text={event.name} /></h3>
            <p className={s.text}>May 31, {event.venue}</p>
            <span className={s.button}>Request your invitation</span>
          </div>
        </a>}
        {canada && <a className={s.canada} href={canada.href}><Globe /><div><h3>{canada.title}</h3><span className={s.by}>{canada.by}</span></div></a>}
      </div>
      <div className={s.wrap}>{stage}</div>

      <div className={`${s.wrap} ${s.halves}`}>
        <div>{column(WEST).map(stop => <Card key={stop.href} stop={stop} sizes="(max-width: 759px) 100vw, 40vw" />)}</div>
        <div className={s.meridian} aria-hidden="true"><span>West</span><span>East</span></div>
        <div>{column(EAST).map(stop => <Card key={stop.href} stop={stop} sizes="(max-width: 759px) 100vw, 40vw" />)}</div>
      </div>

      <Parallel name="Tropic of Cancer, 23.4° N" bend={30} />
      <div className={s.wrap}><Open name="Singapore" lat={1.3} /></div>
      <Parallel name="Equator" bend={0} />
      <div className={s.wrap}>
        <Open name="Nairobi" lat={-1.3} />
        {australia && <Card stop={australia} kind="flip" sizes="(max-width: 759px) 100vw, 60vw" />}
      </div>
      <Parallel name="Tropic of Capricorn, 23.4° S" bend={-30} />
      <div className={s.wrap}><Open name="São Paulo" lat={-23.6} /></div>
    </section>
  )
}

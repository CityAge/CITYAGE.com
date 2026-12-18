import { Fragment } from 'react'
import Image from '@/components/site-image'
import { StoryImage } from '@/components/story-image'
import { SECTIONS, storyHref, type SectionStory } from '@/lib/magazine'
import { NEXT_WEST_OPEN, NORTHERN_CENTURY_OPEN } from '@/lib/site'
import { Compass, Globe, Orbit, Portrait } from './artwork'
import styles from './home.module.css'

// This edition's display headlines and art stay paired with their published stories.
const miller = '/frontiers/the-inflection-point-was-real'
const nield = '/magazine/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo'
const canada = '/magazine/canada-is-in-the-global-spotlight-which-country-will-the-world-see'
const flights = '/magazine/jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing'
const moreStories = [
  {
    href: '/studio?film=best-day-ever', image: 'best-day-ever.jpg',
    headline: 'Best Day Ever with Douglas Coupland',
    alt: 'Douglas Coupland in Best Day Ever', crop: '63% center',
  },
  {
    href: '/magazine/q-day-by-2029-cities-must-encrypt-or-crack-open', image: 'q-day.png',
    headline: 'Can Cities Encrypt in Time for Q-Day?',
  },
  {
    href: '/search?q=Space%20and%20the%20City', image: 'lift-off.jpg', alt: 'Launch photographed by Forest Katsch',
    headline: 'Space and the City',
  },
  {
    href: '/magazine/controlling-the-alien-mind', image: 'alien-mind.jpg',
    headline: 'Controlling the Alien Mind', crop: '60% center',
  },
  {
    href: '/magazine/iran-war-sends-borrowing-costs-surging-squeezing-city-budgets', image: 'city-budgets.png',
    headline: 'How the Iran War Is Squeezing City Budgets',
  },
]
const onCover = new Set([miller, nield, canada, flights, ...moreStories.map(story => story.href)])
const nextWest = NEXT_WEST_OPEN ? '/the-next-west' : '/contact?subject=next-west'

// Public event links depend on editorial availability in every environment.
const north = NORTHERN_CENTURY_OPEN

export function Contents() {
  return (
    <nav aria-label="Contents">
      <p className={styles.label}>Sections</p>
      {SECTIONS.filter(item => item.slug !== 'culture').map(section => <a key={section.slug} href={'/' + section.slug}>{section.name}</a>)}
      <p className={styles.label}>CityAge</p>
      <a href="#events">Events</a><a href="/studio">Studio</a><a href="/people">People</a>
      <a href="/partners">Partners</a><a href="/purpose">Purpose</a><a href="/contact">Contact</a>
      <a href="/search">Search</a><a href="/subscribe">Subscribe</a>
    </nav>
  )
}

export function Cover() {
  return (
    <section className={styles.cover} aria-label="Cover stories">
      <article className={styles.lead}>
        <a href={miller}>
          <div className={styles.art}>
            <StoryImage src="/retrofuture/leaving-earth.png" alt="A shuttle climbs above the city in vermilion and cobalt" sizes="(max-width: 759px) 100vw, (max-width: 1500px) 48vw, 710px" priority />
          </div>
          <h2>The Business<br/>of <em>Leaving Earth</em></h2>
          <p>Charles Miller spent 40 years trying to open spaceflight to entrepreneurs. What finally <span className={styles.tail}>changed?<svg aria-hidden="true" viewBox="0 0 30 14" fill="none" stroke="currentColor" strokeWidth="1.05"><path d="M0 7H28M22 1l6 6-6 6"/></svg></span></p>
        </a>
      </article>
      <aside className={styles.briefs} aria-label="Editor's picks">
        <a href={canada}>
          <Globe/>
          <h2>Which Canada Will the World See?</h2>
          <span className={styles.by}>By Bob Pickard</span>
        </a>
        <a href={nield}>
          <Portrait/>
          <h2>Tokyo in <em>90 Minutes?</em></h2>
          <span className={styles.by}>With George Nield</span>
        </a>
        <a href={flights}>
          <h2>When a City Loses Its Last Direct Flight</h2>
        </a>
      </aside>
      <aside className={styles.shorts} aria-label="More from CityAge">
        <div className={styles.shortHead}>More from CityAge</div>
        {moreStories.map(({ href, image, headline, alt, crop }, index) => (
          <Fragment key={href}>
            {index > 0 && <hr />}
            <a href={href}>
              <div className={styles.thumb} style={{ objectPosition: crop }}>
                <StoryImage src={'/retrofuture/' + image} alt={alt ?? ''} sizes="(max-width: 759px) 84px, 74px" />
              </div>
              <div>
                <h2>{headline}</h2>
              </div>
            </a>
          </Fragment>
        ))}
      </aside>
    </section>
  )
}

export function EventFeature() {
  if (!north && !NEXT_WEST_OPEN) {
    return (
      <section id="events" className={styles.event} aria-label="CityAge Events">
        <a href="/past-events/">
          <div>
            <span className={styles.label}><Compass/> CityAge Events</span>
            <h2>On the <em>CityAge Stage</em></h2>
            <p>Explore past forums and the ideas that brought people together.</p>
            <span className={styles.action}>Past events →</span>
          </div>
          <div className={styles.landscape}>
            <StoryImage src="/earth-lights.jpg" alt="Earth at night" sizes="(max-width: 759px) 100vw, 56vw" />
          </div>
        </a>
      </section>
    )
  }
  const href = north ? '/northern-century' : nextWest
  return (
    <section id="events" className={styles.event} aria-label="CityAge Events">
      <a href={href}>
        <div>
          <span className={styles.label}><Compass/> CityAge Events <i>/</i> {north ? 'Ottawa' : 'Vancouver'}</span>
          <h2>{north ? <>The Northern <em>Century</em></> : <>The Next <em>West</em></>}</h2>
          <p>{north ? 'Who will build, finance and govern the next generation of northern infrastructure?' : 'Vancouver, January 2027. A half-day. Four rooms in one.'}</p>
          <span className={styles.action}>{north ? 'Explore the programme' : 'Apply for an invitation'}</span>
        </div>
        <div className={styles.landscape}>
          <StoryImage src={north ? '/northern-century-earth.jpg' : '/vancouver-banner.jpg'} alt={north ? 'The Arctic seen from orbit' : 'Vancouver'} sizes="(max-width: 759px) 100vw, 56vw" />
        </div>
      </a>
    </section>
  )
}

type BriefingArt = {
  image: string
  square?: string
  alt: string
  summary: string
  crop?: string
}

// Art and text belong to a published story, never to its position in the feed.
const illustrations: Record<string, BriefingArt> = {
  'golden-domes-next-test-is-procurement': {
    image: 'dome', square: 'dome-mobile',
    alt: 'A golden dome with a red price tag hangs above a city',
    summary: 'The Pentagon is aiming for 2028.',
  },
  'cyclone-knocks-out-8-of-global-lng-asian-cities-now-exposed': {
    image: 'cyclone', crop: styles.cyclone,
    alt: 'A tanker’s wake curls into a cyclone',
    summary: 'Shipments from Qatar stopped, too.',
  },
  'institutional-capital-floods-space-and-cities-are-why-it-matters': {
    image: 'orbit', crop: styles.coin,
    alt: 'A silver dollar orbits above skyscrapers',
    summary: 'Your ride home starts in orbit.',
  },
}

function BriefingItem({ story }: { story: SectionStory }) {
  const art = story.slug ? illustrations[story.slug] : undefined
  const author = story.author?.trim()
  const deck = story.deck?.trim()
  const summary = art?.summary ?? (deck && deck.length <= 80 ? deck : null)
  return (
    <article>
      <a href={storyHref(story)}>
        {art ? (
          <picture className={styles.frame}>
            {art.square && <source media="(max-width: 759px)" srcSet={'/retrofuture/' + art.square + '.webp'} />}
            <Image src={'/retrofuture/' + art.image + '.webp'} className={art.crop} alt={art.alt} fill unoptimized loading="lazy" />
          </picture>
        ) : story.image_url && (
          <div className={styles.frame}>
            <StoryImage src={story.image_url} alt="" sizes="(max-width: 759px) 100px, 30vw" />
          </div>
        )}
        <h3>{story.headline}</h3>
        {summary && <p>{summary}</p>}
        {author && <span className={styles.signature}>
          {author.toLowerCase() === 'miro cernetig' && <span className={styles.authorFace}>
            <Image src="/miro-cernetig.png" alt="" width={96} height={96} />
          </span>}
          {author}
        </span>}
      </a>
    </article>
  )
}

export function Briefing({ stories }: { stories: SectionStory[] }) {
  const items = stories.filter(story => !onCover.has(storyHref(story))).slice(0, 3)
  return (
    <section className={styles.briefing} aria-labelledby="briefing">
      <div className={styles.line}>
        <h2 id="briefing">The <em>Briefing</em></h2>
        <a href="/search">Search stories ↗</a>
      </div>
      {items.length > 0 && (
        <div className={styles.grid}>
          {items.map(story => <BriefingItem key={story.id} story={story} />)}
        </div>
      )}
    </section>
  )
}

export function FromCityAge() {
  return (
    <section className={styles.more} aria-label="From CityAge">
      <div id="orbit">
        <span className={styles.label}><Orbit/> CityAge Orbit</span>
        <h2>Space and the City</h2>
        <a href={miller}>Charles Miller on the Business of Spaceflight ↗</a>
        <a href={nield}>George Nield on the Rise of Spaceports ↗</a>
      </div>
      <div>
        <span className={styles.label}>Knowledge Partners</span>
        <h2>At the Same Table</h2>
        <p>Businesses, universities and governments working with CityAge since 2012.</p>
        <a className={styles.action} href="/partners">Our partners</a>
      </div>
      {north && NEXT_WEST_OPEN ? <div>
        <span className={styles.label}>CityAge Events</span>
        <h2>The Next West</h2>
        <p>Vancouver, January 2027. A half-day. Four rooms in one.</p>
        <a className={styles.action} href={nextWest}>{NEXT_WEST_OPEN ? 'Apply for an invitation' : 'Register your interest'}</a>
      </div> : <div>
        <span className={styles.label}>CityAge</span>
        <h2>Our purpose</h2>
        <p>Earth’s two per cent. Where human and financial capital meet.</p>
        <a className={styles.action} href="/purpose">About CityAge</a>
      </div>}
    </section>
  )
}

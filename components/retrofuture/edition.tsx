import { Fragment } from 'react'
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
    headline: 'Best Day Ever with Douglas Coupland', section: 'CityAge Studio',
    alt: 'Douglas Coupland in Best Day Ever', crop: '63% center',
  },
  {
    href: '/magazine/q-day-by-2029-cities-must-encrypt-or-crack-open', image: 'q-day.png',
    headline: 'Can cities encrypt in time for Q-Day?', section: 'Frontiers',
  },
  {
    href: '#orbit', image: 'lift-off.jpg', alt: 'Launch photographed by Forest Katsch',
    headline: 'Space and the city', section: 'CityAge Orbit',
  },
  {
    href: '/magazine/controlling-the-alien-mind', image: 'alien-mind.jpg',
    headline: 'Controlling the alien mind', section: 'Frontiers', crop: '60% center',
  },
  {
    href: '/magazine/iran-war-sends-borrowing-costs-surging-squeezing-city-budgets', image: 'city-budgets.png',
    headline: 'How the Iran war is squeezing city budgets', section: 'Money',
  },
]
const onCover = new Set([miller, nield, canada, flights, ...moreStories.map(story => story.href)])
const nextWest = NEXT_WEST_OPEN ? '/the-next-west' : '/contact?subject=next-west'

// The preview can showcase the creative while the programme remains private.
const north = NORTHERN_CENTURY_OPEN || process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'

export function Contents() {
  return (
    <nav aria-label="Contents">
      <p className={styles.label}>Sections</p>
      {SECTIONS.map(section => <a key={section.slug} href={'/' + section.slug}>{section.name}</a>)}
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
          <span className={styles.label}><Orbit/> Frontiers <i>/</i> With Charles Miller</span>
          <h2>The business<br/>of <em>leaving Earth</em></h2>
          <p>Charles Miller spent 40 years trying to open spaceflight to entrepreneurs. What finally changed?</p>
          <span className={styles.action}>Read the interview</span>
        </a>
      </article>
      <aside className={styles.briefs} aria-label="Editor's picks">
        <a href={canada}>
          <Globe/>
          <span className={styles.label}>Power <i>/</i> Opinion</span>
          <h2>Which Canada will the world see?</h2>
          <span className={styles.by}>By Bob Pickard</span>
        </a>
        <a href={nield}>
          <Portrait/>
          <span className={styles.label}>In conversation</span>
          <h2>Tokyo in <em>90 minutes?</em></h2>
          <span className={styles.by}>With George Nield</span>
        </a>
        <a href={flights}>
          <span className={styles.label}>Cities <i>/</i> Transport</span>
          <h2>When a city loses its last direct flight</h2>
        </a>
      </aside>
      <aside className={styles.shorts} aria-label="More from CityAge">
        <div className={styles.shortHead}>More from CityAge</div>
        {moreStories.map(({ href, image, headline, section, alt, crop }, index) => (
          <Fragment key={href}>
            {index > 0 && <hr />}
            <a href={href}>
              <div className={styles.thumb} style={{ objectPosition: crop }}>
                <StoryImage src={'/retrofuture/' + image} alt={alt ?? ''} sizes="(max-width: 759px) 84px, 74px" />
              </div>
              <div>
                <h2>{headline}</h2>
                <span className={styles.label}>{section}</span>
              </div>
            </a>
          </Fragment>
        ))}
      </aside>
    </section>
  )
}

export function EventFeature() {
  const href = north ? (NORTHERN_CENTURY_OPEN ? '/northern-century' : '/contact') : nextWest
  return (
    <section id="events" className={styles.event} aria-label="CityAge Events">
      <a href={href}>
        <div>
          <span className={styles.label}><Compass/> CityAge Events <i>/</i> {north ? 'Ottawa' : 'Vancouver'}</span>
          <h2>{north ? <>The Northern <em>Century</em></> : <>The Next <em>West</em></>}</h2>
          <p>{north ? 'Who will build, finance and govern the next generation of northern infrastructure?' : 'Vancouver, January 2027. A half-day. Four rooms in one.'}</p>
          <span className={styles.action}>{north ? (NORTHERN_CENTURY_OPEN ? 'Explore the programme' : 'Enquire about the forum') : (NEXT_WEST_OPEN ? 'Apply for an invitation' : 'Register your interest')}</span>
        </div>
        <div className={styles.landscape}>
          <StoryImage src={north ? '/northern-century-earth.jpg' : '/vancouver-banner.jpg'} alt={north ? 'The Arctic seen from orbit' : 'Vancouver'} sizes="(max-width: 759px) 100vw, 56vw" />
        </div>
      </a>
    </section>
  )
}

export function Briefing({ stories }: { stories: SectionStory[] }) {
  const items = stories.filter(story => !onCover.has(storyHref(story))).slice(0, 8)
  return (
    <section className={styles.briefing} aria-labelledby="briefing">
      <div className={styles.line}>
        <h2 id="briefing">The briefing</h2>
        <a href="/search">Search stories ↗</a>
      </div>
      {items.length > 0 && (
        <div className={styles.grid}>
          {items.map(story => (
            <article key={story.id}>
              <a href={storyHref(story)}>
                {story.image_url && <div className={styles.frame}>
                  <StoryImage src={story.image_url} alt="" sizes="(max-width: 540px) 95vw, (max-width: 960px) 46vw, 23vw" />
                </div>}
                <span className={styles.label}>{story.vertical}</span>
                <h3>{story.headline}</h3>
                {!story.image_url && story.deck && <p>{story.deck}</p>}
                <span className={styles.by}>{story.readMin} min read</span>
              </a>
            </article>
          ))}
        </div>
      )}
      <nav className={styles.sections} aria-label="Browse by section">
        {SECTIONS.map(section => <a key={section.slug} href={'/' + section.slug}>{section.name}</a>)}
      </nav>
    </section>
  )
}

export function FromCityAge() {
  return (
    <section className={styles.more} aria-label="From CityAge">
      <div id="orbit">
        <span className={styles.label}><Orbit/> CityAge Orbit</span>
        <h2>Space and the city</h2>
        <a href={miller}>Charles Miller on the business of spaceflight ↗</a>
        <a href={nield}>George Nield on the rise of spaceports ↗</a>
      </div>
      <div>
        <span className={styles.label}>Knowledge Partners</span>
        <h2>At the same table</h2>
        <p>Businesses, universities and governments working with CityAge since 2012.</p>
        <a className={styles.action} href="/partners">Our partners</a>
      </div>
      {north ? <div>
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

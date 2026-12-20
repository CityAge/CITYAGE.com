import { Fragment } from 'react'
import Image from '@/components/site-image'
import { StoryImage } from '@/components/story-image'
import { fetchActiveSections, storyHref, type SectionStory } from '@/lib/magazine'
import { NEXT_WEST_OPEN, NORTHERN_CENTURY_OPEN } from '@/lib/site'
import { Compass, Globe, Orbit, Portrait } from './artwork'
import { Headline } from './headline'
import type { Cover as CoverData } from '@/lib/front-page'
import styles from './home.module.css'

const miller = '/frontiers/the-inflection-point-was-real'
const nield = '/magazine/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo'
const nextWest = NEXT_WEST_OPEN ? '/the-next-west' : '/contact?subject=next-west'

// Public event links depend on editorial availability in every environment.
const north = NORTHERN_CENTURY_OPEN

/** The menu. A section shows once it has a published story. */
export async function Contents() {
  const sections = await fetchActiveSections()
  return (
    <nav aria-label="Contents">
      <p className={styles.label}>Sections</p>
      {sections.map(section => <a key={section.slug} href={'/' + section.slug}>{section.name}</a>)}
      <p className={styles.label}>CityAge</p>
      <a href="#events">Events</a><a href="/studio">Studio</a><a href="/people">People</a>
      <a href="/partners">Partners</a><a href="/purpose">Purpose</a><a href="/contact">Contact</a>
      <a href="/search">Search</a><a href="/subscribe">Subscribe</a>
    </nav>
  )
}

/** The homepage cover. Every slot comes from the Supabase `front_page` table. */
export function Cover({ cover }: { cover: CoverData }) {
  const { lead, picks, more } = cover
  return (
    <section className={styles.cover} aria-label="Cover stories">
      {lead && <article className={styles.lead}>
        <a href={lead.href}>
          {lead.image_url && <div className={styles.art}>
            <StoryImage src={lead.image_url} alt={lead.image_alt ?? ''} sizes="(max-width: 759px) 100vw, (max-width: 1500px) 48vw, 710px" priority />
          </div>}
          <h2><Headline text={lead.headline} /></h2>
          {lead.deck && <p><Tail text={lead.deck} /></p>}
        </a>
      </article>}
      {picks.length > 0 && <aside className={styles.briefs} aria-label="Editor's picks">
        {picks.map(item => (
          <a key={item.id} href={item.href}>
            {item.art === 'globe' && <Globe/>}
            {item.art === 'portrait' && item.image_url && <Portrait src={item.image_url} />}
            <h2><Headline text={item.headline} /></h2>
            {item.byline && <span className={styles.by}>{item.byline}</span>}
          </a>
        ))}
      </aside>}
      {more.length > 0 && <aside className={styles.shorts} aria-label="More from CityAge">
        <div className={styles.shortHead}>More from CityAge</div>
        {more.map((item, index) => (
          <Fragment key={item.id}>
            {index > 0 && <hr />}
            <a href={item.href}>
              {item.image_url && <div className={styles.thumb} style={{ objectPosition: item.image_position ?? undefined }}>
                <StoryImage src={item.image_url} alt={item.image_alt ?? ''} sizes="(max-width: 759px) 84px, 74px" />
              </div>}
              <div>
                <h2><Headline text={item.headline} /></h2>
              </div>
            </a>
          </Fragment>
        ))}
      </aside>}
    </section>
  )
}

/** The deck's last word carries the arrow, so the arrow never wraps onto a line by itself. */
function Tail({ text }: { text: string }) {
  const cut = text.lastIndexOf(' ')
  const head = cut > 0 ? text.slice(0, cut + 1) : ''
  const last = cut > 0 ? text.slice(cut + 1) : text
  return <>{head}<span className={styles.tail}>{last}<svg aria-hidden="true" viewBox="0 0 30 14" fill="none" stroke="currentColor" strokeWidth="1.05"><path d="M0 7H28M22 1l6 6-6 6"/></svg></span></>
}

export function EventFeature() {
  if (!north && !NEXT_WEST_OPEN) {
    return (
      <section id="events" className={styles.event} aria-label="CityAge Events">
        <a href="/people">
          <div>
            <span className={styles.label}><Compass/> CityAge Events</span>
            <h2>On the <em>CityAge Stage</em></h2>
            <p>More than 1,000 leaders have spoken at CityAge forums. Meet them.</p>
            <span className={styles.action}>Meet the speakers →</span>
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

function BriefingItem({ story }: { story: SectionStory }) {
  const author = story.author?.trim()
  const deck = story.deck?.trim()
  const summary = story.summary?.trim() || (deck && deck.length <= 80 ? deck : null)
  const art = story.art_url ?? story.image_url
  return (
    <article>
      <a href={storyHref(story)}>
        {art && (
          <picture className={styles.frame}>
            {story.art_url && story.art_square_url && <source media="(max-width: 759px)" srcSet={story.art_square_url} />}
            <Image src={art} alt={story.art_url ? story.art_alt ?? '' : ''} fill unoptimized loading="lazy"
              style={story.art_position ? { objectPosition: story.art_position } : undefined} />
          </picture>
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

/** The newest stories not already on the cover. Fills itself as stories are published. */
export function Briefing({ stories, exclude }: { stories: SectionStory[]; exclude: Set<string> }) {
  const items = stories.filter(story => !exclude.has(storyHref(story))).slice(0, 3)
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

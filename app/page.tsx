import type { Metadata } from 'next'
import Link from 'next/link'
import { CampaignBanner } from '@/components/campaign-banner'
import { MagazineHeader } from '@/components/magazine-header'
import { MagazineFooter } from '@/components/magazine-footer'
import { StageBand } from '@/components/stage-band'
import { LiveStrip, TwoPerCent, PostalCodeEditions, SundayLetter } from '@/components/house-bands'
import { ArticleCard } from '@/components/article-card'
import { HeroGrid } from '@/components/hero-grid'
import { StoryBox } from '@/components/story-box'
import { HouseTile, type HouseEntry } from '@/components/house-tile'
import { LeadLiftoff, LIFTOFF_PHOTO, LIFTOFF_PHOTO_CREDIT } from '@/components/lead-liftoff'
import { fetchWellStories, storyHref, type SectionStory } from '@/lib/magazine'
import { fetchDoorSpeakerFaces, stableSpeakerShuffle } from '@/lib/speakers'
import { NEXT_WEST_OPEN, NORTHERN_CENTURY_OPEN, SITE_URL } from '@/lib/site'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

/** Tells Google who CityAge is: name, address, logo and LinkedIn. */
const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': 'NewsMediaOrganization',
  name: 'CityAge',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-ca-black.png`,
  email: 'info@cityage.com',
  sameAs: ['https://www.linkedin.com/company/cityage/'],
}

const MILLER_HREF = '/frontiers/the-inflection-point-was-real'

/** House tile, top of column three. One shows per page load, at random. */
const ALL_HOUSE_ENTRIES: HouseEntry[] = [
  {
    image: '/vancouver-banner.jpg',
    headline: 'The Next West.',
    body: 'Vancouver, January 2027. A half-day. Four rooms in one.',
    // While the page is held back, the tile is a register-interest note to the house.
    cta: NEXT_WEST_OPEN ? 'Apply for an invitation' : 'Register your interest',
    href: NEXT_WEST_OPEN ? '/the-next-west' : '/contact?subject=next-west',
  },
  {
    image: '/northern-century-earth.jpg',
    headline: 'The Northern Century.',
    body: 'A network of the leaders shaping the North.',
    cta: 'Join',
    href: '/northern-century',
  },
  {
    // The picture is Best Day Ever, so the link opens that film on /studio.
    image: '/best-day-ever-thumb.jpg',
    headline: 'CityAge Studio.',
    body: 'Those who tell the stories rule the world.',
    cta: 'Watch',
    href: '/studio?film=best-day-ever',
  },
]
const HOUSE_ENTRIES = ALL_HOUSE_ENTRIES
  .filter((e) => NORTHERN_CENTURY_OPEN || e.href !== '/northern-century')

/** ceil(words / 220) of the Miller page text; it is a static page, not a magazine row. */
const MILLER_READ_MIN = 2

/** One column of the well: stacked boxes with a rule between each. */
function WellColumn({ stories, head }: { stories: SectionStory[]; head?: React.ReactNode }) {
  return (
    <div className="flex flex-col divide-y divide-[#2A2824]">
      {head ? <div className="pb-7">{head}</div> : null}
      {stories.map((story) => (
        <div key={story.id} className="py-7 first:pt-0 last:pb-0">
          <StoryBox story={story} />
        </div>
      ))}
    </div>
  )
}

export default async function Home() {
  const [stories, doorFaces] = await Promise.all([
    fetchWellStories(9),
    fetchDoorSpeakerFaces(),
  ])
  const readyDoor = stableSpeakerShuffle(doorFaces).slice(0, 48)
  const doorMid = Math.ceil(readyDoor.length / 2)
  const doorTop = readyDoor.slice(0, doorMid)
  const doorBottom = readyDoor.slice(doorMid)
  // One supporting story below the lead; the rest alternate between side columns.
  const [belowLead, ...sideStories] = stories
  const columnTwo = sideStories.filter((_, i) => i % 2 === 0)
  const columnThree = sideStories.filter((_, i) => i % 2 === 1)

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0A]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }} />
      {NEXT_WEST_OPEN ? <CampaignBanner /> : null}

      <MagazineHeader hideRailOnPhone mastheadIsH1 />
      <LiveStrip />

      <main className="flex-grow max-w-[1400px] mx-auto w-full bg-[#0B0B0A]">
        <span id="power" className="paper-anchor" />
        <span id="money" className="paper-anchor" />
        <span id="cities" className="paper-anchor" />
        <span id="frontiers" className="paper-anchor" />
        <span id="culture" className="paper-anchor" />

        <HeroGrid
          leadColumn={
            <>
            <ArticleCard
              id="miller"
              title="Space: commercialization is rocketing ahead under U.S. President Donald Trump"
              vertical="Frontiers"
              tagline="Charles Miller, who spoke at CityAge Orbit in Washington, on the commercialization of space."
              excerpt={null}
              date=""
              readTime={`${MILLER_READ_MIN} min read`}
              isLead
              image={LIFTOFF_PHOTO}
              imageOverlay={<LeadLiftoff />}
              imageCredit={`Photograph: ${LIFTOFF_PHOTO_CREDIT.name}`}
              variant="hero-lead"
              href={MILLER_HREF}
            />
            {belowLead ? (
              <article className="mt-7 pt-7 border-t border-[#2A2824]">
                <span className="type-kicker">{belowLead.vertical}</span>
                <h3 className="type-rail-h mt-2">
                  <Link href={storyHref(belowLead)} className="story-link">
                    {belowLead.headline}
                  </Link>
                </h3>
                {belowLead.deck ? <p className="type-deck text-[#B8B2A4] mt-3">{belowLead.deck}</p> : null}
                <span className="type-meta block mt-3">{belowLead.readMin} min read</span>
              </article>
            ) : null}
            </>
          }
          middleColumn={<WellColumn stories={columnTwo} />}
          sidebarColumn={<WellColumn stories={columnThree} head={<HouseTile entries={HOUSE_ENTRIES} />} />}
        />
      </main>

      {NORTHERN_CENTURY_OPEN ? (
      <CampaignBanner
        image="/northern-century-earth.jpg"
        crop="object-top"
        heading="The Northern Century."
        italic="The ice is melting. The contest for the North is heating up."
        description="Convening leaders in finance, government and northern communities. Coming soon."
        ctaLabel="Register your interest"
        href="/northern-century"
        priority={false}
      />
      ) : null}

      <TwoPerCent />
      <PostalCodeEditions />
      <SundayLetter />

      <StageBand top={doorTop} bottom={doorBottom} />
      <MagazineFooter />
    </div>
  )
}

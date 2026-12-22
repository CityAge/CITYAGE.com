import { CartoonFeature } from '@/components/retrofuture/cartoon'
import type { Metadata } from 'next'
import { DoorSpeakersStrip } from '@/components/door-speakers-strip'
import { MagazineFooter } from '@/components/magazine-footer'
import { Briefing, Contents, Cover, EventFeature, EventBanner } from '@/components/retrofuture/edition'
import { FrontPage } from '@/components/retrofuture/navigation'
import styles from '@/components/retrofuture/home.module.css'
import { fetchWellStories } from '@/lib/magazine'
import { coverHrefs, fetchCover } from '@/lib/front-page'
import { fetchDoorSpeakerFaces } from '@/lib/speakers'
import { SITE_URL } from '@/lib/site'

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

export default async function Home() {
  const [cover, stories, faces] = await Promise.all([fetchCover(), fetchWellStories(15), fetchDoorSpeakerFaces()])
  // The speaker feed already applies the stable CityAge Stage shuffle.
  const reel = faces.slice(0, 48)
  const middle = Math.ceil(reel.length / 2)
  return (
    <FrontPage menu={<Contents />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }} />
      <EventBanner />
      <main id="cover" className={styles.wrap}>
        <Cover cover={cover} />
        <section className={styles.stage} id="speakers" aria-labelledby="stage">
          <div className={styles.line}>
            <h2 id="stage">The CityAge Stage</h2>
            <a href="/people">Speaker directory ↗</a>
          </div>
          {reel.length > 0 && <DoorSpeakersStrip top={reel.slice(0, middle)} bottom={reel.slice(middle)} />}
        </section>
        <EventFeature />
        <Briefing stories={stories} exclude={coverHrefs(cover)} />
        <CartoonFeature />
      </main>
      <MagazineFooter />
    </FrontPage>
  )
}

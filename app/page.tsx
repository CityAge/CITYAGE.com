import { CartoonFeature } from '@/components/retrofuture/cartoon'
import type { Metadata } from 'next'
import { DoorSpeakersStrip } from '@/components/door-speakers-strip'
import { MagazineFooter } from '@/components/magazine-footer'
import { Contents, EventBanner, openEvent } from '@/components/retrofuture/edition'
import { FrontPage } from '@/components/retrofuture/navigation'
import styles from '@/components/retrofuture/home.module.css'
import { fetchWellStories } from '@/lib/magazine'
import { Lead, Planet } from '@/components/planet/planet'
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
  const [stories, faces, event] = await Promise.all([fetchWellStories(30), fetchDoorSpeakerFaces(), openEvent()])
  // The speaker feed already applies the stable CityAge Stage shuffle.
  const reel = faces.slice(0, 48)
  const middle = Math.ceil(reel.length / 2)
  const stage = (
    <section className={styles.stage} id="speakers" aria-labelledby="stage">
      <div className={styles.line}>
        <h2 id="stage">The CityAge Stage</h2>
        <a href="/people">Speaker directory ↗</a>
      </div>
      {reel.length > 0 && <DoorSpeakersStrip top={reel.slice(0, middle)} bottom={reel.slice(middle)} />}
    </section>
  )
  return (
    <FrontPage menu={<Contents />}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }} />
      <EventBanner />
      <main id="cover">
        <Lead stories={stories} />
        <Planet stories={stories} event={event} stage={stage} />
        <div className={styles.wrap}><CartoonFeature /></div>
      </main>
      <MagazineFooter />
    </FrontPage>
  )
}

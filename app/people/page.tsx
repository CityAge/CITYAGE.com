import { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'
import { MagazineFooter } from '@/components/magazine-footer'
import { fetchPeopleWallFaces, stableSpeakerShuffle } from '@/lib/speakers'
import { PeopleWall } from './people-wall'
import { PeopleList } from './people-list'

export const metadata: Metadata = {
  title: 'People — CityAge',
  description: 'The leaders who have taken the CityAge stage since 2012, listed A to Z.',
  alternates: { canonical: '/people' },
}

export const revalidate = 3600

export default async function PeoplePage() {
  const speakers = stableSpeakerShuffle(await fetchPeopleWallFaces())

  return (
    <Reader>
      <main>
        <header className={r.opening}>
          <h1>The CityAge <i>Stage</i></h1>
          <p className={r.deck}>Meet the leaders who have joined CityAge to share ideas and help shape the urban planet.</p>
        </header>
        <div className={s.people}>
          <PeopleWall speakers={speakers} />
          <PeopleList speakers={speakers} />
        </div>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

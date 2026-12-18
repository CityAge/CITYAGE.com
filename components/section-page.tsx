import { presentListing } from '@/lib/story-presentation'
import { MagazineFooter } from '@/components/magazine-footer'
import { Reader } from '@/components/retrofuture/reader'
import { Globe } from '@/components/retrofuture/artwork'
import { StoryImage } from '@/components/story-image'
import { fetchSectionStories, storyHref, type SectionName } from '@/lib/magazine'
import { miller } from '@/lib/miller'
import { nieldPath, canadaPath } from '@/lib/editorial-search'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'

export async function SectionPage({ name }: { name: SectionName }) {
  const stories = (await fetchSectionStories(name)).map(presentListing).map(story => ({
    ...story, href: storyHref(story), image_url: story.image_url || (storyHref(story) === nieldPath ? '/retrofuture/lift-off.jpg' : null),
  }))
  const entries = name === 'Frontiers'
    ? [...stories, { ...miller, image_url: '/retrofuture/leaving-earth.png' }]
    : stories

  return (
    <Reader>
      <main>
        <header className={r.opening}><h1>{name}</h1></header>
        <div className={s.section}>
          <div className={s.grid}>
            {entries.map(item => (
              <article key={item.href}>
                <a href={item.href}>
                  {item.image_url ? (
                    <div className={s.art}>
                      <StoryImage src={item.image_url} alt="" sizes="(max-width: 700px) 100vw, 400px" />
                    </div>
                  ) : item.href === canadaPath ? <div className={s.art}><Globe /></div> : null}
                  <h2>{item.headline}</h2>
                  {item.deck && <p>{item.deck}</p>}
                  {item.author && <span className={s.meta}>{item.author}</span>}
                </a>
              </article>
            ))}
          </div>
          {entries.length === 0 && <p>There are no stories to display here yet.</p>}
          <nav className={s.more} aria-label="More from CityAge">
            <a href="/search">Search stories</a>
            <a href="/studio">CityAge Studio</a>
            <a href="/contact?subject=contribute">Contribute a story</a>
          </nav>
        </div>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

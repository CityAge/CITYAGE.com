import type { Metadata } from 'next'
import { Reader } from '@/components/retrofuture/reader'
import { MagazineFooter } from '@/components/magazine-footer'
import { search, normalize } from '@/lib/editorial-search'
import { fetchSearchRows } from '@/lib/search-rows'
import { fetchCartoons } from '@/lib/cartoons'
import { fetchCover } from '@/lib/front-page'
import r from '@/components/retrofuture/reader.module.css'
import s from '@/components/retrofuture/interior.module.css'

export const metadata: Metadata = { title: 'Search — CityAge', robots: { index: false } }
export const dynamic = 'force-dynamic'

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const params = await searchParams
  const term = typeof params.q === 'string' ? params.q.trim().slice(0, 120) : ''
  const [rows, cartoons, cover] = normalize(term)
    ? await Promise.all([fetchSearchRows(), fetchCartoons(), fetchCover()])
    : [[], [], null]
  const hits = search(term, rows ?? [], cartoons, cover)
  const pages = Math.max(1, Math.ceil(hits.length / 20))
  const page = Math.max(1, Math.min(pages, parseInt(params.page || '1', 10) || 1))
  const link = (n: number) => '/search?' + new URLSearchParams({ q: term, page: String(n) })

  return (
    <Reader>
      <main>
        <header className={r.opening}>
          <h1>Search <i>CityAge</i></h1>
          <form action="/search" role="search" method="get" className={s.search}>
            <label htmlFor="site-search" className="sr-only">Search stories and contributors</label>
            <input key={term} type="search" id="site-search" name="q" maxLength={120} defaultValue={term}
              placeholder="Story, person or subject" />
            <button type="submit">Search <span aria-hidden="true">→</span></button>
          </form>
        </header>
        <div className={r.reading}>
          {!term ? (
            <div className={s.suggestions}>
              <h2>Explore the magazine</h2>
              {['Space and the City', 'Charles Miller', 'George Nield', 'Bob Pickard', 'Q-Day'].map(name =>
                <a key={name} href={'/search?q=' + encodeURIComponent(name)}>{name} <span aria-hidden="true">↗</span></a>
              )}
            </div>
          ) : (
            <>
              <p role="status" className={s.meta}>
                {rows === null ? 'Some stories are unavailable. Please try again shortly.'
                  : hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + term + '”'}
              </p>
              {rows && !hits.length && <p>Try a shorter phrase or a contributor’s name.</p>}
              <ol className={s.results}>
                {hits.slice((page - 1) * 20, page * 20).map(item => (
                  <li key={item.href}>
                    <a href={item.href}>
                      <h2>{item.headline}</h2>
                      {item.deck && <p>{item.deck}</p>}
                      {item.author && <span className={s.meta}>{item.author}</span>}
                    </a>
                  </li>
                ))}
              </ol>
              {pages > 1 && <nav className={s.pager} aria-label="Result pages">
                {page > 1 && <a href={link(page - 1)}>← Previous</a>}
                {page < pages && <a href={link(page + 1)}>Next →</a>}
              </nav>}
            </>
          )}
          <p className={s.more}><a href="/people">Find a speaker</a><a href="/studio">Watch Studio films</a></p>
        </div>
      </main>
      <MagazineFooter />
    </Reader>
  )
}

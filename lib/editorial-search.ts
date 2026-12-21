import type { Cartoon } from './cartoons'
import type { Cover } from './front-page'
import { storyHref, type StoryRecord } from './magazine'
import { miller, exchanges } from './miller'

// Aliases describe already-published destinations. They cannot publish a database draft.
export const nieldPath = '/magazine/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo'
export const canadaPath = '/magazine/canada-is-in-the-global-spotlight-which-country-will-the-world-see'
// Collection names that gather the Orbit interviews. Cover headlines are added from the database.
const collections: Record<string, string[]> = {
  [miller.href]: ['Space and the City', 'Charles Miller on the Business of Spaceflight'],
  [nieldPath]: ['George Nield', 'George Nield on the Rise of Spaceports', 'Space and the City', 'CityAge Orbit'],
}

/** A story's other titles: its collections plus any headline the cover gives it. */
function alternateTitles(cover: Cover | null): Record<string, string[]> {
  const titles: Record<string, string[]> = {}
  for (const [href, list] of Object.entries(collections)) titles[href] = [...list]
  const items = cover ? [cover.lead, ...cover.picks, ...cover.more] : []
  for (const item of items) {
    if (!item) continue
    const plain = item.headline.replace(/\*/g, '').replace(/\s*\n\s*/g, ' ')
    ;(titles[item.href] ??= []).push(plain)
  }
  return titles
}

export type Row = Pick<StoryRecord, 'id' | 'slug' | 'headline' | 'display_headline' | 'deck' | 'vertical' | 'author' | 'body' | 'published_at'>
export type Entry = Omit<Row, 'id' | 'slug' | 'display_headline'> & { href: string }

export function normalize(value: string) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

export function search(term: string, rows: Row[], cartoons: Cartoon[] = [], cover: Cover | null = null): Entry[] {
  const alternates = alternateTitles(cover)
  const phrase = normalize(term)
  if (!phrase) return []
  const words = [...new Set(phrase.split(' '))]
  const entries = new Map<string, Entry>()
  entries.set(miller.href, { ...miller, body: exchanges.map(x => x.q + ' ' + x.a).join(' ') })
  for (const cartoon of cartoons) {
    const href = cartoon.signed ? '/cartoons' : '/cartoons/' + cartoon.slug
    entries.set(cartoon.signed ? href + '#' + cartoon.slug : href, {
      href, headline: cartoon.title, deck: cartoon.caption, author: cartoon.author,
      vertical: 'CityAge Cartoons', published_at: null,
      body: ['cartoon', cartoon.handle, cartoon.alt, cartoon.story].join(' '),
    })
  }
  for (const { display_headline, id: _id, slug: _slug, ...row } of rows) {
    const href = storyHref({ id: _id, slug: _slug })
    entries.set(href, { ...row, headline: display_headline?.trim() || row.headline, href })
    if (display_headline?.trim()) (alternates[href] ??= []).push(row.headline)
  }
  const hits: { entry: Entry; score: number }[] = []
  for (const entry of entries.values()) {
    const titles = [entry.headline, ...(alternates[entry.href] || [])].map(normalize)
    const author = normalize(entry.author || '')
    const deck = normalize(entry.deck || '')
    const text = [ ...titles, author, deck, normalize(entry.vertical), normalize(entry.body || '') ].join(' ')
    // Require full tokens in loose matches. A Q in "equity" isn't a Q-Day reference.
    const tokens = new Set(text.split(' '))
    const score = titles.includes(phrase) ? 6
      : titles.some(t => t.includes(phrase)) ? 5
      : author.includes(phrase) ? 4
      : deck.includes(phrase) ? 3
      : text.includes(phrase) ? 2
      : words.every(w => tokens.has(w)) ? 1 : 0
    if (score) hits.push({ entry, score })
  }
  return hits.sort((a, b) => b.score - a.score ||
    (b.entry.published_at || '').localeCompare(a.entry.published_at || '')).map(h => h.entry)
}

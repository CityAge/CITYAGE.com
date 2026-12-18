import { cartoons } from './cartoons'
import { storyHref, type StoryRecord } from './magazine'
import { miller, exchanges } from './miller'

// Aliases describe already-published destinations. They cannot publish a database draft.
export const nieldPath = '/magazine/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo'
export const canadaPath = '/magazine/canada-is-in-the-global-spotlight-which-country-will-the-world-see'
const alternateTitles: Record<string, string[]> = {
  [miller.href]: ['The Business of Leaving Earth', 'Space and the City', 'Charles Miller on the Business of Spaceflight'],
  [nieldPath]: ['Tokyo in 90 Minutes?', 'George Nield', 'George Nield on the Rise of Spaceports', 'Space and the City', 'CityAge Orbit'],
  '/magazine/controlling-the-alien-mind': ['Controlling the Alien Mind'],
  [canadaPath]: ['Which Canada Will the World See?'],
  '/magazine/jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing': ['When a City Loses Its Last Direct Flight'],
  '/magazine/q-day-by-2029-cities-must-encrypt-or-crack-open': ['Can Cities Encrypt in Time for Q-Day?'],
  '/magazine/iran-war-sends-borrowing-costs-surging-squeezing-city-budgets': ['How the Iran War Is Squeezing City Budgets'],
}

export type Row = Pick<StoryRecord, 'id' | 'slug' | 'headline' | 'deck' | 'vertical' | 'author' | 'body' | 'published_at'>
export type Entry = Omit<Row, 'id' | 'slug'> & { href: string }

export function normalize(value: string) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

export function search(term: string, rows: Row[]): Entry[] {
  const phrase = normalize(term)
  if (!phrase) return []
  const words = [...new Set(phrase.split(' '))]
  const entries = new Map<string, Entry>()
  entries.set(miller.href, { ...miller, body: exchanges.map(x => x.q + ' ' + x.a).join(' ') })
  for (const cartoon of cartoons) {
    const href = '/cartoons/' + cartoon.slug
    entries.set(href, {
      href, headline: cartoon.title, deck: cartoon.caption, author: cartoon.author,
      vertical: 'CityAge Cartoons', published_at: null,
      body: ['cartoon', cartoon.handle, cartoon.alt, cartoon.story].join(' '),
    })
  }
  for (const row of rows) {
    const href = storyHref(row)
    entries.set(href, { ...row, href })
  }
  const hits: { entry: Entry; score: number }[] = []
  for (const entry of entries.values()) {
    const titles = [entry.headline, ...(alternateTitles[entry.href] || [])].map(normalize)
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

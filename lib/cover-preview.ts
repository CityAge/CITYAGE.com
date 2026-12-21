import type { Cover, CoverItem } from '@/lib/front-page'

/**
 * TEMPORARY, Vercel previews only: shows Miro a proposed cover without editing the live `front_page` rows,
 * which the live site shares. Once approved, make this swap in the database and delete this file.
 */
export function proposedCover(cover: Cover): Cover {
  if (process.env.VERCEL_ENV !== 'preview' || !cover.lead) return cover
  const shuttle: CoverItem = { ...cover.lead, slot: 'more', headline: cover.lead.headline.replace(/\n/g, ' ').replace(/\*/g, ''), deck: null }
  const lead: CoverItem = {
    ...cover.lead,
    id: 'proposed-lead',
    headline: 'The Arctic\nDefence Boom\nIs *Open for Business*',
    deck: 'Where the money is going, and what it takes to win it.',
    href: '/magazine/ottawa-arctic-defence-boom-open-for-business',
    image_url: '/retrofuture/inuvik-airbase.webp',
    image_alt: 'A blueprint unrolls into a runway across the Mackenzie Delta as a crane raises a hangar frame beside a parked CF-18',
  }
  // The shuttle takes the place of "Space and the City", which opened a search page rather than a story.
  return { ...cover, lead, more: cover.more.map(item => (item.href.startsWith('/search') ? { ...shuttle, position: item.position } : item)) }
}

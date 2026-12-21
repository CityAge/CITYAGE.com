import { readTable } from '@/lib/supabase/rest'

/**
 * The homepage cover lives in the Supabase `front_page` table.
 * slot: 'lead' (the big story), 'pick' (left column), 'more' (right column), each in position order.
 * headline: a new line starts a new line; *words* are set in italic.
 * art: drawn art the design provides ('globe', or 'portrait' around image_url).
 */
export type CoverItem = {
  id: string
  slot: 'lead' | 'pick' | 'more'
  position: number
  headline: string
  deck: string | null
  byline: string | null
  href: string
  image_url: string | null
  image_alt: string | null
  image_position: string | null
  art: 'globe' | 'portrait' | null
}

export type Cover = { lead: CoverItem | null; picks: CoverItem[]; more: CoverItem[] }

const SELECT = 'id,slot,position,headline,deck,byline,href,image_url,image_alt,image_position,art'

export async function fetchCover(): Promise<Cover> {
  const rows = await readTable<CoverItem>('front_page', `select=${SELECT}&order=slot.asc,position.asc`)
  return {
    lead: rows.find(row => row.slot === 'lead') ?? null,
    picks: rows.filter(row => row.slot === 'pick'),
    more: rows.filter(row => row.slot === 'more'),
  }
}

/** The addresses already on the cover, so the feed below doesn't repeat them. */
export function coverHrefs(cover: Cover): Set<string> {
  return new Set([cover.lead, ...cover.picks, ...cover.more].filter(Boolean).map(item => item!.href))
}

import { readTable } from '@/lib/supabase/rest'

/**
 * CityAge cartoons live in the Supabase `cartoons` table, newest first.
 * A signed cartoon has its caption and signature drawn into the art, so it has
 * no caption of its own and no "behind the cartoon" page.
 */
export type Cartoon = {
  slug: string
  title: string
  caption: string | null
  alt: string
  art: string
  social: string | null
  author: string
  handle: string | null
  story: string | null
  source: string | null
  url: string | null
  signed: boolean
}

type CartoonRow = {
  slug: string
  title: string
  caption: string | null
  alt: string
  art_url: string
  social_url: string | null
  author: string
  handle: string | null
  story: string | null
  source: string | null
  source_url: string | null
  signed: boolean
}

const SELECT = 'slug,title,caption,alt,art_url,social_url,author,handle,story,source,source_url,signed'

function toCartoon(row: CartoonRow): Cartoon {
  return {
    slug: row.slug,
    title: row.title,
    caption: row.caption,
    alt: row.alt,
    art: row.art_url,
    social: row.social_url,
    author: row.author,
    handle: row.handle,
    story: row.story,
    source: row.source,
    url: row.source_url,
    signed: row.signed,
  }
}

/** Every published cartoon, newest first. */
export async function fetchCartoons(): Promise<Cartoon[]> {
  const rows = await readTable<CartoonRow>('cartoons', `select=${SELECT}&order=published_at.desc`)
  return rows.map(toCartoon)
}

/** Cartoons that have their own page: the ones with a caption and a story behind them. */
export function hasPage(item: Cartoon): boolean {
  return !item.signed && Boolean(item.caption)
}

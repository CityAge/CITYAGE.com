import { supabaseEnv } from '@/lib/supabase/env'

/**
 * Stories for the 78521 edition come from the Supabase `magazine` table:
 * rows with franchise = '78521'. The beat is the row's sub_vertical:
 * 'Pad & Federal', 'Port & Capital', 'The Corridor', 'Life in 78521', or 'Letters'.
 * Fails quietly to an empty list so the page always renders.
 */
export type ZipStory = {
  id: string
  slug: string | null
  headline: string
  deck: string | null
  beat: string | null
  author: string | null
  body: string | null
  featured: boolean
  published_at: string | null
}

export const BEATS = [
  { id: 'pad', name: 'Pad & Federal', watch: 'SpaceX, Starship, every launch, the FAA and Washington.' },
  { id: 'port', name: 'Port & Capital', watch: 'The Port of Brownsville, the metals company and its refinery, and the money moving in.' },
  { id: 'corridor', name: 'The Corridor', watch: 'The lines out of 78521: Louisiana, the Space Coast, the supply chain and the rival spaceports.' },
  { id: 'life', name: 'Life in 78521', watch: 'Brownsville’s growth, the fight over the beach at Boca Chica, and the space tourism economy as it arrives.' },
] as const

export async function getZipStories(): Promise<ZipStory[]> {
  const env = supabaseEnv()
  if (!env) return []
  try {
    const select = 'id,slug,headline,deck,sub_vertical,author,body,featured,published_at'
    const res = await fetch(
      `${env.url}/rest/v1/magazine?select=${select}&status=eq.published&franchise=eq.78521&order=featured.desc,published_at.desc&limit=40`,
      { headers: { apikey: env.key, Authorization: `Bearer ${env.key}` }, next: { revalidate: 1800 } },
    )
    if (!res.ok) return []
    const rows = (await res.json()) as (Omit<ZipStory, 'beat'> & { sub_vertical: string | null })[]
    return rows.map(({ sub_vertical, ...r }) => ({ ...r, beat: sub_vertical }))
  } catch {
    return []
  }
}

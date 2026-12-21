import { supabaseEnv } from './supabase/env'
import type { Row } from './editorial-search'

// The search term stays on the server. Only published stories enter this query.
export async function fetchSearchRows(): Promise<Row[] | null> {
  const env = supabaseEnv()
  if (!env) return null
  try {
    const rows: Row[] = []
    const signal = AbortSignal.timeout(10000)
    let cursor = ''
    while (true) {
      const query = new URLSearchParams({
        select: 'id,slug,headline,display_headline,deck,vertical,author,body,published_at',
        status: 'eq.published', order: 'id.asc', limit: '100',
      })
      if (cursor) query.set('id', 'gt.' + cursor)
      const response = await fetch(env.url + '/rest/v1/magazine?' + query, {
        headers: { apikey: env.key, Authorization: 'Bearer ' + env.key },
        signal, cache: 'no-store',
      })
      if (!response.ok) return null
      const batch: Row[] = await response.json()
      if (!Array.isArray(batch)) return null
      if (!batch.length) return rows
      const next = batch[batch.length - 1].id
      if (!next || next <= cursor) return null
      rows.push(...batch)
      cursor = next
    }
  } catch { return null }
}

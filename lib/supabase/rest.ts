import { supabaseEnv } from '@/lib/supabase/env'

/**
 * Read rows from a public Supabase table through its REST API. Returns [] when
 * the environment is not set or the database cannot answer, so pages still render.
 */
export async function readTable<T>(table: string, query: string): Promise<T[]> {
  const env = supabaseEnv()
  if (!env) return []
  try {
    const res = await fetch(`${env.url}/rest/v1/${table}?${query}`, {
      headers: { apikey: env.key, Authorization: `Bearer ${env.key}` },
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(10000),
    })
    if (!res.ok) return []
    const rows = (await res.json()) as unknown
    return Array.isArray(rows) ? (rows as T[]) : []
  } catch {
    return []
  }
}

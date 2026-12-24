import { readTable } from '@/lib/supabase/rest'

/** The Northern Century front page. Every line on it is a row in Supabase `northern_items`. */
export type NorthernItem = {
  id: string
  slot: 'note' | 'lead' | 'story' | 'pulse' | 'tender' | 'next' | 'person'
  pillar: string | null
  headline: string | null
  line: string | null
  source_name: string | null
  source_url: string | null
  happened_on: string | null
  closes_on: string | null
  value_text: string | null
}

/** Someone in the room: a `person` row. `source_url` is their LinkedIn page, `image_url` their picture, `source_name` its credit. */
export type NorthernPerson = {
  id: string
  headline: string
  line: string | null
  source_url: string | null
  image_url: string | null
  source_name: string | null
}

export async function fetchNorthernPeople(): Promise<NorthernPerson[]> {
  const rows = await readTable<NorthernPerson>(
    'northern_items',
    'select=id,headline,line,source_url,image_url,source_name&slot=eq.person&published=is.true&headline=not.is.null&order=position.asc',
  )
  return rows
}

/** Today's date in Yellowknife, so a tender drops off after its closing day in the North. */
export const northernToday = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Yellowknife' })

/** Dollars in a value line ("About $5B", "Up to $54M"), so the biggest work comes first. No public figure counts as zero. */
export function dollars(text: string | null) {
  const found = text?.match(/\$\s?([\d,.]+)\s*(B|M|K)?/i)
  if (!found) return 0
  const scale = { b: 1e9, m: 1e6, k: 1e3 }[(found[2] ?? '').toLowerCase()] ?? 1
  return Number(found[1].replace(/,/g, '')) * scale || 0
}

export async function fetchNorthernFront() {
  const rows = await readTable<NorthernItem>(
    'northern_items',
    'select=id,slot,pillar,headline,line,source_name,source_url,happened_on,closes_on,value_text&published=is.true&order=position.asc,created_at.desc',
  )
  const today = northernToday()
  const slot = (name: NorthernItem['slot']) => rows.filter(row => row.slot === name)
  return {
    note: slot('note')[0] ?? null,
    lead: slot('lead')[0] ?? null,
    stories: slot('story').slice(0, 4),
    pulse: slot('pulse').sort((a, b) => (b.happened_on ?? '').localeCompare(a.happened_on ?? '')).slice(0, 15),
    tenders: slot('tender').filter(row => row.closes_on && row.closes_on >= today)
      .sort((a, b) => dollars(b.value_text) - dollars(a.value_text) || a.closes_on!.localeCompare(b.closes_on!)).slice(0, 8),
    next: slot('next').slice(0, 4),
    people: slot('person').filter(row => row.headline).slice(0, 12),
  }
}

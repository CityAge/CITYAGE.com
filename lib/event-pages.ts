import { readTable } from '@/lib/supabase/rest'
import { storyHref, type SectionStory } from '@/lib/magazine'

/**
 * Event pages live in Supabase (`event_pages`), never in the code.
 * One row per page; `published` decides whether the public can see it.
 * Speaker slots come from `event_speakers`, joined to `speakers` once confirmed.
 * The news feed is the newest published stories whose `franchise` matches the page's.
 */
/** On a campaign hub a theme can also list `northern_projects` by slug. */
export type EventTheme = { title: string; text: string; projects?: string[] }
/** A session with an `image` is shown as an illustrated card; one without is a slim line. */
export type EventSession = { time: string; title: string; note?: string; image?: string; alt?: string }

export type EventPage = {
  id: string
  slug: string
  franchise: string | null
  name: string
  kicker: string | null
  subtitle: string | null
  intro: string | null
  event_date: string | null
  starts_at: string | null
  ends_at: string | null
  venue: string | null
  city: string | null
  attendance: string | null
  seats_note: string | null
  quote: string | null
  thesis: string | null
  themes: EventTheme[]
  programme: EventSession[]
  programme_note: string | null
  speakers_note: string | null
  hero_image: string | null
  hero_alt: string | null
  request_heading: string | null
  request_text: string | null
  host_name: string | null
  host_note: string | null
}

export type SpeakerSlot = {
  id: string
  role: string
  organisation: string | null
  confirmed: boolean
  speaker: { name: string; title: string | null; organisation: string | null; headshot_url: string | null; photo_url: string | null; linkedin_url: string | null } | null
}

export type FeedStory = Pick<SectionStory, 'id' | 'slug' | 'headline' | 'deck' | 'summary' | 'author' | 'vertical' | 'published_at' | 'art_url' | 'art_alt' | 'art_position' | 'image_url'> & {
  display_headline: string | null
  href: string
}

export async function fetchEventPage(slug: string): Promise<EventPage | null> {
  const rows = await readTable<EventPage>('event_pages', `select=*&slug=eq.${encodeURIComponent(slug)}&published=is.true&limit=1`)
  const page = rows[0]
  if (!page?.name) return null
  return {
    ...page,
    themes: Array.isArray(page.themes) ? page.themes : [],
    programme: Array.isArray(page.programme) ? page.programme : [],
  }
}

export async function fetchSpeakerSlots(eventPageId: string): Promise<SpeakerSlot[]> {
  return readTable<SpeakerSlot>(
    'event_speakers',
    `select=id,role,organisation,confirmed,speaker:speakers(name,title,organisation,headshot_url,photo_url,linkedin_url)` +
      `&event_page_id=eq.${encodeURIComponent(eventPageId)}&order=position.asc`,
  )
}

/** The newest published stories tagged for this event's franchise. Empty when none are tagged. */
export async function fetchFranchiseFeed(franchise: string | null, limit = 4): Promise<FeedStory[]> {
  if (!franchise) return []
  const rows = await readTable<Omit<FeedStory, 'href'>>(
    'magazine',
    `select=id,slug,headline,display_headline,deck,summary,author,vertical,published_at,art_url,art_alt,art_position,image_url` +
      `&status=eq.published&franchise=eq.${encodeURIComponent(franchise)}&order=published_at.desc&limit=${limit}`,
  )
  return rows.filter(row => row.id && row.headline).map(row => ({ ...row, href: storyHref(row) }))
}

export type NorthernProject = { slug: string; name: string; place: string | null; status: string | null; summary: string | null; source_url: string | null; story_url: string | null }

/** The published projects behind Northern Pulse, also used on The Northern Century hub. */
export async function fetchNorthernProjects(): Promise<NorthernProject[]> {
  return readTable<NorthernProject>('northern_projects', 'select=slug,name,place,status,summary,source_url,story_url&published=is.true')
}

/**
 * Live readings for 78521, fetched on the server and refreshed every 30 minutes.
 * All free public sources; each one fails quietly to null so the page always renders.
 *   Launches: The Space Devs Launch Library 2 (location 143 = SpaceX Starbase, TX)
 *   Weather:  US National Weather Service, station KBRO (Brownsville/South Padre Island airport)
 *   Tides:    NOAA CO-OPS, station 8779770 (Port Isabel, TX)
 */

const REVALIDATE = 1800
const UA = { 'User-Agent': 'cityage.com/78521 (info@cityage.com)', Accept: 'application/json' }

export type Launch = { name: string; net: string; status: string; statusName: string }
export type Weather = { tempC: number | null; windKmh: number | null; windDir: string | null; text: string | null; at: string | null }
export type Tide = { time: string; feet: number; type: 'High' | 'Low' }

async function getJson<T>(url: string, headers: Record<string, string> = {}): Promise<T | null> {
  try {
    const res = await fetch(url, { headers, next: { revalidate: REVALIDATE }, signal: AbortSignal.timeout(6000) })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export async function getLaunches(): Promise<Launch[]> {
  type R = { results?: { name: string; net: string; status?: { abbrev?: string; name?: string } }[] }
  const data = await getJson<R>('https://ll.thespacedevs.com/2.3.0/launches/upcoming/?location__ids=143&limit=3&mode=list&format=json')
  return (data?.results ?? []).map((l) => ({
    name: l.name,
    net: l.net,
    status: l.status?.abbrev ?? '',
    statusName: l.status?.name ?? '',
  }))
}

const COMPASS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']

export async function getWeather(): Promise<Weather | null> {
  type R = { properties?: { temperature?: { value: number | null }; windSpeed?: { value: number | null }; windDirection?: { value: number | null }; textDescription?: string; timestamp?: string } }
  const data = await getJson<R>('https://api.weather.gov/stations/KBRO/observations/latest', UA)
  const p = data?.properties
  if (!p) return null
  const deg = p.windDirection?.value
  return {
    tempC: p.temperature?.value ?? null,
    windKmh: p.windSpeed?.value ?? null,
    windDir: typeof deg === 'number' ? COMPASS[Math.round(deg / 22.5) % 16] : null,
    text: p.textDescription || null,
    at: p.timestamp ?? null,
  }
}

export async function getTides(): Promise<Tide[]> {
  // Today's date in Central time, as YYYYMMDD, so the window starts at local midnight.
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const begin = parts.replace(/-/g, '')
  type R = { predictions?: { t: string; v: string; type: 'H' | 'L' }[] }
  const data = await getJson<R>(
    `https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?station=8779770&product=predictions&datum=MLLW&time_zone=lst_ldt&units=english&interval=hilo&format=json&begin_date=${begin}&range=48&application=cityage`,
  )
  const nowLocal = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())
  return (data?.predictions ?? [])
    .filter((p) => p.t >= nowLocal)
    .slice(0, 2)
    .map((p) => ({ time: p.t, feet: Number(p.v), type: p.type === 'H' ? 'High' : 'Low' }))
}

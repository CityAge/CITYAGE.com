/**
 * MOCK-UP ONLY. Where each story takes place. If this design is chosen, these move into
 * Supabase (place, latitude, longitude on `magazine`), so a new story finds its own spot.
 */
export type Place = { name: string; lat: number }

export const PLACES: Record<string, Place> = {
  '/magazine/controlling-the-alien-mind': { name: 'San Francisco', lat: 37.8 },
  '/magazine/ottawa-arctic-defence-boom-open-for-business': { name: 'Inuvik', lat: 68.4 },
  '/studio?film=best-day-ever': { name: 'Vancouver', lat: 49.3 },
  '/magazine/canada-is-in-the-global-spotlight-which-country-will-the-world-see': { name: 'Ottawa', lat: 45.4 },
  '/magazine/iran-war-sends-borrowing-costs-surging-squeezing-city-budgets': { name: 'New York', lat: 40.7 },
  '/magazine/golden-domes-next-test-is-procurement': { name: 'The Pentagon', lat: 38.9 },
  '/magazine/q-day-by-2029-cities-must-encrypt-or-crack-open': { name: 'Mountain View', lat: 37.4 },
  '/magazine/get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo': { name: 'Tokyo', lat: 35.7 },
  '/magazine/jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing': { name: 'Strait of Hormuz', lat: 26.6 },
  '/magazine/ras-laffan-strike-cuts-17-of-qatars-lng-for-half-a-decade': { name: 'Ras Laffan', lat: 25.9 },
  '/magazine/cyclone-knocks-out-8-of-global-lng-asian-cities-now-exposed': { name: 'Western Australia', lat: -20.7 },
}

export function degrees(lat: number) {
  return `${Math.abs(lat).toFixed(1)}° ${lat < 0 ? 'S' : 'N'}`
}

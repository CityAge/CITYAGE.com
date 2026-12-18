// Presentation for this edition only. Keep stored copy, addresses and source images intact.
const titles: Record<string, string> = {
  'canada-is-in-the-global-spotlight-which-country-will-the-world-see': 'Which Canada Will the World See?',
  'get-ready-for-trips-between-spaceports-and-rocket-ships-to-tokyo': 'Tokyo in 90 Minutes?',
  'jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing': 'When a City Loses Its Last Direct Flight',
  'q-day-by-2029-cities-must-encrypt-or-crack-open': 'Can Cities Encrypt in Time for Q-Day?',
  'iran-war-sends-borrowing-costs-surging-squeezing-city-budgets': 'How the Iran War Is Squeezing City Budgets',
  'controlling-the-alien-mind': 'Controlling the Alien Mind',
}

const art: Record<string, { file: string; alt: string }> = {
  'institutional-capital-floods-space-and-cities-are-why-it-matters': {
    file: 'orbit.webp', alt: 'A silver dollar orbits above skyscrapers',
  },
  'cyclone-knocks-out-8-of-global-lng-asian-cities-now-exposed': {
    file: 'cyclone.webp', alt: 'An LNG tanker leaves a cyclone in its wake',
  },
  'jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing': {
    file: 'flights.webp', alt: 'A jet leaves a broken flight path behind it',
  },
  'ras-laffan-strike-cuts-17-of-qatars-lng-for-half-a-decade': {
    file: 'ras.webp', alt: 'An hourglass frames a refinery on the Gulf coast',
  },
  'q-day-by-2029-cities-must-encrypt-or-crack-open': {
    file: 'quantum.webp', alt: 'A lock dissolves into pixels over a city',
  },
  'iran-war-sends-borrowing-costs-surging-squeezing-city-budgets': {
    file: 'budgets.webp', alt: 'A banknote spans the gap in a suspension bridge',
  },
}

export function coverTitle(slug: string | null, original: string) {
  return slug && Object.hasOwn(titles, slug) ? titles[slug] : original
}

type Listing = { slug: string | null; headline: string; image_url: string | null }
export function presentListing<T extends Listing>(row: T) {
  const illustration = row.slug && Object.hasOwn(art, row.slug) ? art[row.slug] : null
  return {
    ...row,
    headline: coverTitle(row.slug, row.headline),
    image_url: illustration ? '/retrofuture/' + illustration.file : row.image_url,
    illustration,
  }
}

export function presentArticle<T extends Listing & {
  body: string | null; author: string | null; image_credit: string | null; image_credit_url: string | null
}>(row: T) {
  const story = presentListing(row)
  if (story.illustration) {
    story.image_credit = 'CityAge illustration · Created with AI'
    story.image_credit_url = null
  }
  // Omit only exact duplicate display lines. Preserve all prose, notes and signatures.
  if (row.slug === 'jet-fuel-has-doubled-air-travels-urban-connective-tissue-is-tearing' && row.body) {
    const [first, ...rest] = row.body.split('\n')
    if (first.replace(/^#{1,3} +/, '').trim() === row.headline) story.body = rest.join('\n').trimStart()
  }
  if (row.slug === 'canada-is-in-the-global-spotlight-which-country-will-the-world-see'
      && row.author === 'Bob Pickard' && row.body) {
    story.body = row.body.replace(/^ *(?:\*{1,2})?By Bob Pickard(?:\*{1,2})? *\r?$/m, '')
  }
  return story
}

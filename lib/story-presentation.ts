// How a story is shown in the new design. Everything comes from the story's row:
// display_headline (a shorter headline) and art_url / art_alt (its house illustration).
// The stored headline, address and source image stay as published.

type Listing = {
  slug: string | null
  headline: string
  image_url: string | null
  art_url?: string | null
  art_alt?: string | null
  display_headline?: string | null
}

export function presentListing<T extends Listing>(row: T) {
  const illustration = row.art_url ? { alt: row.art_alt ?? '' } : null
  return {
    ...row,
    headline: row.display_headline?.trim() || row.headline,
    image_url: row.art_url || row.image_url,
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
  // Display clean-up only: drop a first line that repeats the headline, and a byline line
  // that repeats the author shown above the story. All other prose is left as written.
  if (row.body) {
    const [first, ...rest] = row.body.split('\n')
    if (first.replace(/^#{1,3} +/, '').trim() === row.headline.trim()) story.body = rest.join('\n').trimStart()
    if (row.author) {
      const name = row.author.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      story.body = (story.body ?? row.body).replace(new RegExp('^ *(?:\\*{1,2})?By ' + name + '(?:\\*{1,2})? *\\r?$', 'm'), '')
    }
  }
  return story
}

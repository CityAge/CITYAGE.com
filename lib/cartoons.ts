// Newest first. The first entry also appears below The Briefing.
export const cartoons = [{
  slug: 'mr-ed-v-ai',
  title: 'Mr. Ed v AI',
  caption: '“Are you listening to me?”',
  author: 'Miro',
  handle: 'MiroC',
  art: '/cartoons/mr-ed-v-ai.webp',
  social: '/cartoons/mr-ed-v-ai-social.png',
  alt: 'A grinning horse leans over Dario Amodei’s desk. He has earbuds in and his eyes on his phone.',
  story: 'Anthropic CEO Dario Amodei told TIME that when he’s in Italy, he talks through big decisions with his horse, Calypso.',
  source: 'TIME',
  url: 'https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei/',
}]

export type Cartoon = typeof cartoons[number]

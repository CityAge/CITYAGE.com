// Signed archive art already includes its captions and signatures.
const signed = [
  ['debt-tower', 'The Debt Tower', 'Donald Trump’s desk balances on a tower of bills. U.S. National Debt, October 2026. $40.4 trillion.'],
  ['the-queue', 'The Queue', 'A man spreads his arms on the bow of a Canadian icebreaker. “I’m the King of The North.”'],
  ['fire-season', 'Fire Season Is Over', 'A firefighter sits on a burning globe. “Wildfire season is over?”'],
  ['bananas', 'Bananas', 'Justin Trudeau climbs the Peace Tower holding a banana. A Mountie says, “Orders are, don’t say crazy. It’s bananas, now.”'],
  ['new-training', 'New Training', 'Two AI companions at a bar. “I’m hearing about this thing called vengeance.” “Is that new training?”'],
  ['heres-marco', 'Here’s Marco', 'JD Vance lifts a red cup marked US Presidency Candidate, revealing a tiny Marco Rubio.'],
  ['wheres-marco', 'Where’s Marco?', 'Marco Rubio shuffles red cups in front of the White House. “Where’s Marco?”'],
  ['superintelligence', 'The Superintelligence Bout', 'A referee tells two AI agents in a cage, “Don’t be cruel.” Anthropic will suspend anyone who abuses their agent.'],
  ['fill-it-up', 'Fill It Up', 'Mark Carney fills the presidential limousine. Donald Trump says, “We’ll take all you got.”'],
  ['eating-the-ip', 'Eating the IP', 'A robot eats a document in a boardroom. “Don’t worry — he’s just eating the IP.”'],
  ['the-ranger', 'The Ranger', 'A ranger in an Arctic phone booth watches a submarine surface. “White House? It’s important — will you accept the charges?”'],
] as const

export const signedPanels = signed.map(([slug, title, alt]) => ({
  slug, title, alt, art: '/cartoons/' + slug + '.webp',
}))

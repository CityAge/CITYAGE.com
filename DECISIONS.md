# Locked decisions (do not change)

- The magazine is the front door of cityage.com. Monocle-style: masthead, section rail, story well.
- The drawn CityAge wordmark (/logo-ca-black.png, /logo-ca-white.png) is the masthead. Never replace with typeset text.
- Homepage order: Next West plate → house nav (Purpose / Events / Studio / Partners / Subscribe; Events is a dropdown of the event franchises, not a page) → drawn masthead → section rail POWER | MONEY | CITIES | FRONTIERS | CULTURE → story well (Miller as FRONTIERS lead) → speaker-faces strip → footer.
- Section names and order: Power, Money, Cities, Frontiers, Culture.
- Speaker faces load server-side from Supabase and sit in a strip directly above the footer, linking to /people.
- Studio page stays exactly as it is (dark page, Plato line, logo wall, film grid).
- Purpose page copy stays as it is. One approved addition (16 Nov 2026): a row of four numbers under "A small room of enormous influence." (100+ forums, 50 cities, 1,000+ speakers, 18,000 in the network).
- Network figure everywhere is 18,000 (Miro, 16 Nov 2026). Speakers: 1,000+.
- The newsletter is The Urban Planet, a Sunday letter.
- Design tokens: Newsreader (variable, optical sizing) for all text; drawn wordmark for the masthead; cream #F9F9F7, gold #C5A059; type scale lead 40 / rail 24 / deck 18 / body 17 / kicker+meta 12 caps.
- House look (Miro, 11 Dec 2026): BLACK AND GOLD is the foundation of the CityAge brand: cityage.com, the Postal Code Editions and Studio. Every new thing starts from it. No more palette swings; improve it, don't replace it. Black #0B0B0A, off-white text #F2EEE4 (never pure white), secondary #B8B2A4 / #8A8475, hairlines #2A2824, gold #C5A059; Newsreader for text, JetBrains Mono caps for data lines, kickers and live readings; white drawn wordmark on black. What makes it work: one giant symbol up top (78521 on an edition, 2% on cityage.com), a live data strip, strict numbered order, nothing decorative. Subpages may go much further creatively, but they start from this foundation. Reference: the live /78521 page and the Drive folder "CityAge Design Foundation - Black and Gold". NOT SHIPPED YET: the main site stays as it is until Miro says ship; then the whole site moves in one pass (homepage, sections, articles, Purpose), never piecemeal.
- Day mode: black is the default everywhere. Article pages only may offer a small "Day" reading switch that remembers each reader's choice. The homepage, editions and Studio are always black.
- Postal Code Editions: one place, one letter a week. 78521 (Starbase) is the first, at /78521 and later 78521.cityage.com; X0A (Eastern Arctic) and K1 (Ottawa) follow. Every edition uses the 78521 template; the place changes, the look does not.
- Stories come from the Supabase `magazine` table. Do not hardcode stories.
- Subscribe goes to Beehiiv.
- Images (Miro, 19 Dec 2026): the site uses AI-generated images by default. A real photograph goes up only with the rights holder's clear written permission on file, and is credited. No stock photos without a licence record we can produce. The old WordPress pages (public/__archive) had their stock-risk photos removed for this reason; the list is docs/archive-images-removed.csv.
- Content lives in Supabase, never in the code (Miro, 20 Dec 2026): stories (`magazine`), the homepage cover (`front_page`) and cartoons (`cartoons`) are database rows; Next.js only displays them. The retro-futurism redesign replaces the black-and-gold look (see CLAUDE.md).
- Homepage order (Miro, 21 Dec 2026), replacing the older orders above: cover, next event (only while one is open), speaker faces, The Briefing, cartoon, footer. Right-column cover stories carry a small byline.
- Interviews are Two Per Cent, in the house Q&A format: kicker line SECTION | TWO PER CENT | date | read time; headline; the interview intro as the deck; the dateline line "City, date. As spoken." in italic at the top of the body; one pull quote (a `> ` line) as the single bold move; bold-only lines are the questions, roman paragraphs the answers; no name labels. The subject's words are never changed.

# Northern Pulse

The product is one motion: a slowly rotating globe opening on Canada and Europe; click a dot, fly down to the real place with satellite imagery, read the card, come back up. Everything else on /pulse is furniture and must never get in the way of that motion.

# Names

CityAge is the house. The Northern Century is the campaign, network, newsletter and rooms. Northern Pulse is the globe and its data; its layers are Projects, People, Rooms, Pulse (news) and, later, Watch (threats). Use each name only for its own thing; never 'the map', never 'The North' as a brand.

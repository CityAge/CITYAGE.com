# Locked decisions (do not change)

## The house rule: content lives in Supabase, never in the code (Miro, 20 Dec 2026)

cityage.com is a fully database-driven site: Supabase (Postgres) holds the content, Next.js only displays it, and everything is searchable. Never type stories, headlines, captions, cover choices or cartoon details into the code; that is the old way.

- Stories: the `magazine` table. `display_headline` is a shorter headline for the new design; `art_url`, `art_square_url`, `art_alt`, `art_position` give a story its house illustration; `summary` is its one-line homepage summary (phones); `summary_long` is the two-sentence version the Briefing shows on wide screens.
- Homepage cover: the `front_page` table (slot `lead`, `pick`, `more`, in `position` order). In `headline`, a new line starts a new line and `*words*` are italic. Changing the cover is a database edit, not a code change.
- The Briefing under the cover fills itself with the newest published stories not already on the cover.
- Cartoons: the `cartoons` table, newest first. A `signed` cartoon has its caption drawn in and no page of its own.
- Menu sections appear only once they have a published story (Culture is hidden until it has one).
- Picture files are static files under `public/` for now (`public/retrofuture`, `public/cartoons`); the database row says which file a story, slot or cartoon uses. The `site-art` storage bucket exists for moving them into Supabase.

## The look (Miro, 19-20 Dec 2026): retro-futurism, Every-style

- Black page, off-white type, the drawn CityAge wordmark as the masthead (kept as it is; no added flourish).
- Pictures are AI-made: house illustrations in the retro-futurist style for stories, varied in palette; event pages may use photorealistic AI images of places (never fake photos of real people or of a real venue's interior). Exceptions Miro approved: the Douglas Coupland still (Studio), plus speaker headshots. (The Alien Mind photo was replaced by the bell-jar illustration, Miro, 21 Dec 2026.)
- One accent for buttons: yellow (`--sun`, #f2c94c) with dark text, because orange was hard to read on black (Miro, 20 Dec 2026). Links and labels use the sky blue (`--sky`). The art is not tied to these colours: each image keeps the palette its subject needs, as on Every.
- Sections stay (Power, Money, Cities, Frontiers, Culture, in that order) but the homepage does not show a section rail, to keep it simple.
- No house banner under the masthead yet: that is the next step, held by Miro.
- Day and night: the homepage opens black, with a "Light mode" switch in its menu; article pages open light (cream), with a night-mode button (top right) and A−/A+ text size, for now (Miro, 20 Dec 2026). Each reader's choice is remembered in their browser.
- Homepage order (Miro, 21 Dec 2026): cover, next event (only while one is open), The CityAge Stage speaker faces, The Briefing, cartoon. On phones every cover story comes before the faces. The faces load from Supabase and link to /people.
- The Northern Century is announced on the homepage by one line of words under the masthead, nothing else: no picture banner, no Earth panel (Miro, 21 Dec 2026). It appears when the event page opens (`NORTHERN_CENTURY_OPEN`).
- The cover's right column shows a small byline in capitals under each headline (`front_page.byline`).
- Studio page stays as it is (dark page, Plato line, logo wall, film grid).
- Purpose page copy stays as it is, with its row of four numbers (100+ forums, 50 cities, 1,000+ speakers, 18,000 in the network).
- Network figure everywhere is 18,000. Speakers: 1,000+.
- The newsletter is The Urban Planet, a Sunday letter. Subscribe goes to Beehiiv.
- Images (Miro, 19 Dec 2026): AI-generated house illustrations by default. A real photograph goes up only with the rights holder's clear written permission on file (stored in Google Drive), and is credited. No stock photos without a licence record we can produce. The old WordPress pages were retired on 19 Dec 2026; a private backup is in Google Drive.
- Interviews are Two Per Cent, in the house Q&A format: kicker line SECTION | TWO PER CENT | date | read time; headline; the interview intro as the deck; the dateline line "City, date. As spoken." in italic at the top of the body; one pull quote (a `> ` line) as the single bold move; bold-only lines are the questions, roman paragraphs the answers; no name labels. The subject's words are never changed.
- Postal Code Editions: one place, one letter a week. 78521 (Starbase) is the first, at /78521; X0A (Eastern Arctic) and K1 (Ottawa) follow, all from the 78521 template.

## The Northern Century, Ottawa event page (Miro, 21 Dec 2026)

- The event is called The Northern Century (not The Data Effect). May 31, 2027, the Rideau Club, by invitation and ticketed.
- The page is `/northern-century/ottawa`, private until Miro opens it. All its words come from the `event_pages` row: `host_name` and `host_note` are Miro's welcome; a `programme` session with an `image` shows as an illustrated card, one without as a slim line.
- No speakers section and nobody is called a speaker yet (Miro, 24 Dec 2026). A moving reel of people under the event details shows the depth of the room: `northern_items` rows, slot `person`, with `source_url` as their LinkedIn page `image_url` as the picture (files in `public/northern-century/people`) and `source_name` as its credit; a plain grey box until a picture arrives. They are not added to `speakers`, which feeds the live CityAge Stage and People page. As people confirm, they appear under their session in the agenda (`programme` session `people`, a list of `event_speakers` ids).
- Anyone who requests an invitation gets an automatic thank-you email signed by Miro (Miro, 24 Dec 2026). Its words are `thanks_subject` and `thanks_text` on the `event_pages` row; a blank text turns it off.
- Look: the CityAge masthead, the Earth from edge to edge (a still picture, no lines or labels on it; Miro turned down a turning Earth, 21 Dec 2026), four house illustrations, and the request form as a cream invitation card.
- It is the pattern for future event pages.

## The Northern Century front page (Miro, 22 Dec 2026)

- `/northern-century` is a news front page for busy CEOs, 100 per cent CityAge. Private until Miro opens it. The Ottawa event keeps its own page.
- White type on black, three columns, no pictures. The Northern Century is the masthead; CityAge is one small line at the top left ("From CityAge") and in the footer. Tagline: Build. Protect. Invest. The democratic North.
- Left, Pulse (news, our own headline, always credited and linked; up to 15, newest first). Middle, one big headline, the publisher's line or a quote under it, CityAge stories, then the rest of Pulse as headlines only. Right, open tenders (biggest dollar value first, then closing date; no public figure goes last), what is coming, and the Ottawa invitation. A short row of people at the bottom.
- Every line is a row in `northern_items`. Tender names, buyers, dates and values come from the official notice, never from a model. A tender drops off after its closing date.
- Yellow is only for the invitation and for tenders closing within a week. A story in the middle does not repeat in Pulse.

# Northern Pulse

The product is one motion: a slowly rotating globe opening on Canada and Europe; click a dot, fly down to the real place with satellite imagery, read the card, come back up. Everything else on /pulse is furniture and must never get in the way of that motion.

# Names

CityAge is the house. The Northern Century is the campaign, network, newsletter and rooms. Northern Pulse is the globe and its data; its layers are Projects, People, Rooms, Pulse (news) and, later, Watch (threats). Use each name only for its own thing; never 'the map', never 'The North' as a brand.

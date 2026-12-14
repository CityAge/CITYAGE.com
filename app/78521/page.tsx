import type { Metadata } from 'next'
import s from './ev.module.css'
import { StarbaseClock } from './starbase-clock'
import { getLaunches, getWeather } from './live-data'
import { BEATS, getZipStories, type ZipStory } from './zip-stories'
import { storyHref } from '@/lib/magazine'

export const revalidate = 1800

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric' })
const fmtLong = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric' })
const cToF = (c: number) => Math.round(c * 9 / 5 + 32)

/**
 * 78521: The View From Starbase. An essay-led edition, written by people, about
 * the commercial space economy seen from one postal code. Stories, the lead and
 * letters come from the `magazine` table (franchise = '78521'); see zip-stories.ts.
 * Warm charcoal and gold house look; Letters sit on the toast band.
 */
export const metadata: Metadata = {
  title: '78521: The View From Starbase | CityAge',
  description: 'From the epicentre of the commercial space economy. Starbase, Brownsville, Boca Chica and everywhere it connects. A weekly letter from CityAge.',
  robots: { index: false, follow: false },
}

const UNDERWRITER_MAIL = 'mailto:info@cityage.com?subject=78521%20Founding%20Underwriter'
const LETTERS_MAIL = 'mailto:info@cityage.com?subject=Letter%20to%2078521'

function initials(name: string | null) {
  return (name ?? 'CityAge').split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
}

function Byline({ name, date, label }: { name: string | null; date?: string | null; label?: string | null }) {
  return (
    <div className={s.byline}>
      <span className={s.avatar} aria-hidden="true">{initials(name)}</span>
      <span>
        <b>{name ?? 'CityAge'}</b>
        {date ? <> · {fmtLong(date)}</> : null}
        {label ? <> · <i className={s.label}>{label}</i></> : null}
      </span>
    </div>
  )
}

function StoryItem({ st }: { st: ZipStory }) {
  return (
    <li className={s.item}>
      <Byline name={st.author} date={st.published_at} />
      <a href={storyHref(st)}><h3 className={s.itemH}>{st.headline}</h3></a>
      {st.deck ? <p className={s.itemDeck}>{st.deck}</p> : null}
    </li>
  )
}

function CorridorMap() {
  const mono = { fontFamily: 'JetBrains Mono, monospace' }
  const serif = { fontFamily: 'Newsreader, serif' }
  return (
    <svg viewBox="0 0 960 470" role="img" aria-label="Schematic map of the corridor: Starbase at the centre, with lines to the Port of Brownsville, the refinery, Mexico, Louisiana, the Space Coast in Florida and Washington">
      <defs>
        <pattern id="zipHatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="9" stroke="#34312B" strokeWidth="1.4" />
        </pattern>
      </defs>
      {/* Gulf of Mexico */}
      <path d="M120 470 C 150 360, 200 300, 300 268 S 520 236, 640 240 S 780 250, 820 300 L 860 470 Z" fill="url(#zipHatch)" />
      <path d="M120 470 C 150 360, 200 300, 300 268 S 520 236, 640 240 S 780 250, 820 300 L 860 470" fill="none" stroke="#F2EEE4" strokeWidth="2" />
      <text x="470" y="380" textAnchor="middle" {...mono} fontSize="13" letterSpacing="4" fill="#B8B2A4">GULF OF MEXICO</text>
      {/* Florida peninsula */}
      <path d="M820 300 C 840 330, 862 380, 880 470" fill="none" stroke="#F2EEE4" strokeWidth="2" />

      {/* Lines out of 78521 */}
      <g stroke="#C5A059" strokeWidth="2" fill="none">
        <path d="M150 352 C 300 200, 480 150, 560 196" strokeDasharray="8 6" />
        <path d="M150 352 C 400 120, 700 140, 838 258" strokeDasharray="8 6" />
        <path d="M150 352 C 380 40, 700 30, 870 70" strokeDasharray="3 6" />
        <path d="M150 352 L 112 330" />
        <path d="M150 352 C 170 270, 200 220, 240 196" />
        <path d="M150 352 L 120 420" />
      </g>

      {/* Starbase, the centre */}
      <circle cx="150" cy="352" r="34" fill="none" stroke="#C5A059" strokeWidth="1.5" opacity="0.5" />
      <circle cx="150" cy="352" r="10" fill="#C5A059" />
      <text x="168" y="392" {...serif} fontWeight="700" fontSize="20" fill="#F2EEE4">STARBASE</text>
      <text x="168" y="412" {...mono} fontSize="12" letterSpacing="2" fill="#C5A059">78521</text>

      {/* Nodes */}
      <circle cx="112" cy="330" r="5" fill="#F2EEE4" />
      <text x="100" y="316" textAnchor="end" {...mono} fontSize="11" letterSpacing="2" fill="#B8B2A4">PORT OF</text>
      <text x="100" y="331" textAnchor="end" {...mono} fontSize="11" letterSpacing="2" fill="#B8B2A4">BROWNSVILLE</text>

      <circle cx="240" cy="196" r="5" fill="#F2EEE4" />
      <text x="252" y="182" {...mono} fontSize="11" letterSpacing="2" fill="#B8B2A4">THE REFINERY</text>

      <circle cx="120" cy="420" r="5" fill="#F2EEE4" />
      <text x="108" y="446" textAnchor="middle" {...mono} fontSize="11" letterSpacing="2" fill="#B8B2A4">MEXICO</text>

      <circle cx="560" cy="196" r="6" fill="#F2EEE4" />
      <text x="560" y="166" textAnchor="middle" {...serif} fontWeight="700" fontSize="17" fill="#F2EEE4">LOUISIANA</text>

      <circle cx="838" cy="258" r="6" fill="#F2EEE4" />
      <text x="826" y="236" textAnchor="end" {...serif} fontWeight="700" fontSize="17" fill="#F2EEE4">SPACE COAST</text>

      <circle cx="870" cy="70" r="6" fill="#F2EEE4" />
      <text x="858" y="56" textAnchor="end" {...serif} fontWeight="700" fontSize="17" fill="#F2EEE4">WASHINGTON</text>
      <text x="858" y="92" textAnchor="end" {...mono} fontSize="10.5" letterSpacing="2" fill="#8A8475">FAA · CONGRESS · PENTAGON</text>

    </svg>
  )
}

export default async function Zip78521() {
  const [launches, weather, stories] = await Promise.all([getLaunches(), getWeather(), getZipStories()])
  const next = launches[0]

  const letters = stories.filter((st) => st.beat === 'Letters')
  const pieces = stories.filter((st) => st.beat !== 'Letters')
  const lead = pieces.find((st) => st.featured) ?? null
  const latest = pieces.filter((st) => st.id !== lead?.id).slice(0, 3)
  const byBeat = (name: string) => pieces.filter((st) => st.beat === name && st.id !== lead?.id).slice(0, 3)

  return (
    <main className={s.page}>
      <header className={s.top}>
        <div className={s.wrap}>
          <div className={s.topRow}>
            <a href="https://cityage.com" className={s.house}>CityAge</a>
            <a href="#letter" className={s.subLink}>Subscribe</a>
          </div>
          <div className={s.mast}>
            <div className={s.zip}>78521</div>
            <div className={s.mastText}>
              <h1 className={s.title}>The View From Starbase</h1>
              <p className={s.promise}>Essays and reporting from the epicentre of the commercial space economy. Every Sunday.</p>
            </div>
          </div>
          <p className={s.today}>
            <span className={s.dot} aria-hidden="true">●</span> In Starbase it is <StarbaseClock />
            {weather?.tempC != null ? <> and {cToF(weather.tempC)}°F{weather.text ? <>, {weather.text.toLowerCase()}</> : null}</> : null}.
            {next ? <> The next Starship is set for no earlier than {fmtDate(next.net)}.</> : null}
          </p>
        </div>
      </header>

      <div className={s.wrap}>
        <section className={s.leadGrid} aria-label="This week">
          <article className={s.lead}>
            {lead ? (
              <>
                <p className={s.kicker}>{lead.beat ?? 'This week'}</p>
                <h2 className={s.leadH}><a href={storyHref(lead)}>{lead.headline}</a></h2>
                {lead.deck ? <p className={s.leadDeck}>{lead.deck}</p> : null}
                <Byline name={lead.author ?? 'Miro Cernetig'} date={lead.published_at} />
              </>
            ) : (
              <>
                <p className={s.kicker}>From the publisher</p>
                <h2 className={s.leadH}>The space economy runs through one postal code.</h2>
                <p className={s.leadDeck}>
                  SpaceX builds its rockets here. A company town has become a city. A port is turning into an energy and metals hub, and a public beach sits between them. Every line of the business, from Louisiana to the Space Coast to Washington, leads back to this corner of Texas. This is where we will watch it from.
                </p>
                <Byline name="Miro Cernetig" label="Publisher" />
              </>
            )}
          </article>

          <aside className={s.latest}>
            <h2 className={s.sideH}>Latest</h2>
            {latest.length ? (
              <ul className={s.list}>{latest.map((st) => <StoryItem key={st.id} st={st} />)}</ul>
            ) : (
              <p className={s.soon}>The first dispatches arrive with the first Sunday letter.</p>
            )}
          </aside>
        </section>

        {BEATS.map((b) => {
          const items = byBeat(b.name)
          return (
            <section key={b.id} id={b.id} className={s.column}>
              <div className={s.colHead}>
                <h2 className={s.colH}>{b.name}</h2>
                <p className={s.colWhat}>{b.watch}</p>
              </div>
              {items.length ? (
                <ul className={s.cards}>{items.map((st) => <StoryItem key={st.id} st={st} />)}</ul>
              ) : (
                <p className={s.soon}>First dispatches in preparation.</p>
              )}
            </section>
          )
        })}

        <section className={s.mapSec} aria-labelledby="mapH">
          <div className={s.colHead}>
            <h2 id="mapH" className={s.colH}>Everything connects here</h2>
            <p className={s.colWhat}>The rockets launch from one beach in Texas. The steel, the fuel, the money, the rules and the rivals come from everywhere on this map.</p>
          </div>
          <div className={s.mapbox}><CorridorMap /></div>
        </section>

        <section className={s.publisher} aria-label="The publisher">
          <span className={s.bigAvatar} aria-hidden="true">MC</span>
          <div>
            <p className={s.kicker}>Written by</p>
            <h2 className={s.pubH}>Miro Cernetig</h2>
            <p className={s.pubP}>
              Publisher of CityAge. A former Globe and Mail bureau chief in Beijing and New York and its last full-time Arctic correspondent, with bylines in The Economist and The New York Times. He writes the 78521 essay every week.
            </p>
          </div>
        </section>
      </div>

      <section id="letters" className={s.toast}>
        <div className={s.wrap}>
          <div className={s.colHead}>
            <h2 className={s.colH}>Letters</h2>
            <p className={s.colWhat}>From readers who build, fund, regulate, insure and launch in the space economy.</p>
          </div>
          {letters.length ? (
            <div className={s.letters}>
              {letters.slice(0, 6).map((l) => (
                <article key={l.id} className={s.letter}>
                  <h3 className={s.itemH}>{l.headline}</h3>
                  {l.body ? <p className={s.letterP}>{l.body.split('\n\n')[0]}</p> : null}
                  <Byline name={l.author} label={l.deck} />
                </article>
              ))}
            </div>
          ) : null}
          <p className={s.writeP}>
            Write to 78521. The best letters run every week, edited for length. Please include your name, title and city.{' '}
            <a href={LETTERS_MAIL} className={s.inline}>Send a letter →</a>
          </p>
        </div>
      </section>

      <section id="letter" className={s.signup}>
        <div className={s.wrap}>
          <h2 className={s.signH}>One postal code. The whole space economy.</h2>
          <p className={s.signP}>A Sunday letter for the people who build it, fund it, regulate it and bet on it.</p>
          <a className={s.signBtn} href="https://cityage.com/subscribe">Subscribe</a>
        </div>
      </section>

      <footer className={s.wrap}>
        <div className={s.foot}>
          <span><b className={s.goldText}>Founding Underwriter</b> · One seat, open. <a href={UNDERWRITER_MAIL} className={s.inline}>Underwrite 78521 →</a></span>
          <span>Published by CityAge · Intelligence for the Urban Planet</span>
        </div>
      </footer>
    </main>
  )
}

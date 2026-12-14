import type { Metadata } from 'next'
import s from './zip.module.css'
import { StarbaseClock } from './starbase-clock'
import { Countdown } from './countdown'
import { getLaunches, getWeather, getTides } from './live-data'
import { BEATS, getZipStories, type ZipStory } from './zip-stories'
import { storyHref } from '@/lib/magazine'

export const revalidate = 1800

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric' })
const fmtTideTime = (t: string) => t.slice(11, 16)
const cToF = (c: number) => Math.round(c * 9 / 5 + 32)
const kmhToMph = (k: number) => Math.round(k / 1.609)
const weekOf = () =>
  new Date().toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'long', day: 'numeric', year: 'numeric' })

/**
 * 78521: The View From Starbase. The postal code as the lens on the commercial
 * space economy. Stories, letters and the lead come from the `magazine` table
 * (franchise = '78521'); see zip-stories.ts. Black and gold house look.
 */
export const metadata: Metadata = {
  title: '78521: The View From Starbase | CityAge',
  description: 'From the epicentre of the commercial space economy. Starbase, Brownsville, Boca Chica and everywhere it connects. A weekly letter from CityAge.',
  robots: { index: false, follow: false },
}

const NAV = [
  ['pad', 'Pad & Federal'],
  ['port', 'Port & Capital'],
  ['corridor', 'The Corridor'],
  ['life', 'Life in 78521'],
  ['map', 'The Map'],
  ['letters', 'Letters'],
] as const

const UNDERWRITER_MAIL = 'mailto:info@cityage.com?subject=78521%20Founding%20Underwriter'
const LETTERS_MAIL = 'mailto:info@cityage.com?subject=Letter%20to%2078521'

function SecHead({ n, title, what }: { n: string; title: string; what: [string, string] }) {
  return (
    <div className={s.secHead}>
      <span className={s.secNum}>{n}</span>
      <h2 className={s.secH}>{title}</h2>
      <div className={`${s.mono} ${s.secWhat}`}>{what[0]}<br />{what[1]}</div>
    </div>
  )
}

function Beat({ n, id, name, watch, stories }: { n: string; id: string; name: string; watch: string; stories: ZipStory[] }) {
  return (
    <section id={id} className={s.beat}>
      <div className={`${s.mono} ${s.beatK}`}><span className={s.gold}>{n}</span> {name}</div>
      <p className={s.beatWatch}>{watch}</p>
      {stories.length ? (
        <ul className={s.beatList}>
          {stories.slice(0, 4).map((st) => (
            <li key={st.id}>
              <a href={storyHref(st)}>
                <h3 className={s.beatH}>{st.headline}</h3>
                {st.deck ? <p className={s.beatDeck}>{st.deck}</p> : null}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`${s.mono} ${s.beatEmpty}`}>First dispatches in preparation</p>
      )}
    </section>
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

      <path d="M40 66 L40 26 M31 38 L40 24 L49 38" fill="none" stroke="#F2EEE4" strokeWidth="2" />
      <text x="40" y="88" textAnchor="middle" {...mono} fontSize="12" fill="#F2EEE4">N</text>
    </svg>
  )
}

export default async function Zip78521() {
  const [launches, weather, tides, stories] = await Promise.all([getLaunches(), getWeather(), getTides(), getZipStories()])
  const next = launches[0]
  const firm = next && next.status !== 'TBD'

  const letters = stories.filter((st) => st.beat === 'Letters')
  const beatStories = stories.filter((st) => st.beat !== 'Letters')
  const lead = beatStories.find((st) => st.featured) ?? null
  const byBeat = (name: string) => beatStories.filter((st) => st.beat === name && st.id !== lead?.id)

  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <header>
          <div className={`${s.mono} ${s.topbar}`}>
            <span>Week of {weekOf()}</span>
            <span>Weekly · One read · Five minutes</span>
            <a href="https://cityage.com">CityAge</a>
          </div>
          <div className={s.mast}>
            <div className={s.zip}>78521</div>
            <div className={`${s.mono} ${s.coords}`}>
              <strong>26°N&nbsp;&nbsp;97°W</strong>
              <span>Rio Grande Delta · Texas</span>
            </div>
          </div>
          <h1 className={`${s.mono} ${s.view}`}>The View From Starbase</h1>
          <p className={s.tagline}>
            <b>From the epicentre of the commercial space economy.</b>{' '}
            <i>Starbase, Brownsville, Boca Chica, and everywhere it connects.</i>
          </p>
        </header>

        <div className={s.strip}>
          <div className={`${s.mono} ${s.stripHead}`}><span><span className={s.gold}>●</span> The delta, measured</span><span>Live · refreshed every 30 minutes</span></div>
          <div className={s.cells}>
            <div className={s.cell}>
              <div className={`${s.mono} ${s.cellK}`}>Next launch</div>
              <div className={s.cellV}>{next ? (firm ? <Countdown iso={next.net} /> : `NET ${fmtDate(next.net)}`) : 'None listed'}</div>
              <div className={s.cellS}>{next ? <>{next.name.split('|')[0].trim()} · {next.status === 'TBD' ? 'Date not firm' : next.statusName}</> : 'Starbase pads'}</div>
            </div>
            <div className={s.cell}>
              <div className={`${s.mono} ${s.cellK}`}>Tide · Port Isabel</div>
              <div className={s.cellV}>{tides[0] ? <>{tides[0].type} {fmtTideTime(tides[0].time)}</> : '—'}</div>
              <div className={s.cellS}>{tides[0] ? <>{tides[0].feet.toFixed(1)} ft{tides[1] ? <> · then {tides[1].type.toLowerCase()} {fmtTideTime(tides[1].time)}</> : null}</> : 'NOAA'}</div>
            </div>
            <div className={s.cell}>
              <div className={`${s.mono} ${s.cellK}`}>Starbase time</div>
              <div className={s.cellV}><StarbaseClock /></div>
              <div className={s.cellS}>US Central</div>
            </div>
            <div className={s.cell}>
              <div className={`${s.mono} ${s.cellK}`}>Weather · Brownsville</div>
              <div className={s.cellV}>{weather?.tempC != null ? <>{cToF(weather.tempC)}°F <span className={s.cellS}>{Math.round(weather.tempC)}°C</span></> : '—'}</div>
              <div className={s.cellS}>{weather?.windKmh != null ? <>Wind {weather.windDir ?? ''} {kmhToMph(weather.windKmh)} mph</> : null}{weather?.text ? <> · {weather.text}</> : null}</div>
            </div>
          </div>
        </div>
      </div>

      <nav aria-label="Sections" className={s.nav}>
        <div className={`${s.wrap} ${s.mono} ${s.navIn}`}>
          {NAV.map(([id, name], i) => (
            <a key={id} href={`#${id}`}><span>{String(i + 1).padStart(2, '0')}</span> {name}</a>
          ))}
        </div>
      </nav>

      <div className={s.wrap}>
        <div className={s.lead}>
          <div className={`${s.mono} ${s.kicker}`}>{lead ? (lead.beat ?? 'This week') : 'Why 78521'}</div>
          {lead ? (
            <>
              <h2 className={s.h1}><a href={storyHref(lead)}>{lead.headline}</a></h2>
              {lead.deck ? <p className={s.stand}>{lead.deck}</p> : null}
              <p className={`${s.mono} ${s.byline}`}>By <b>{lead.author ?? 'Miro Cernetig'}</b></p>
            </>
          ) : (
            <>
              <h2 className={s.h1}>The space economy runs through one postal code.</h2>
              <p className={s.stand}>
                SpaceX builds its rockets here. A company town has become a city. A port is turning into an energy and metals hub. A public beach sits between them. And every line of the business, from Louisiana to the Space Coast to Washington, leads back to this corner of Texas.
              </p>
              <p className={`${s.mono} ${s.byline}`}>By <b>Miro Cernetig</b> · Publisher</p>
            </>
          )}
        </div>

        <div className={s.beats}>
          {BEATS.map((b, i) => (
            <Beat key={b.id} n={String(i + 1).padStart(2, '0')} id={b.id} name={b.name} watch={b.watch} stories={byBeat(b.name)} />
          ))}
        </div>

        <section id="map" className={s.section}>
          <SecHead n="05" title="The Map" what={['Everything connects here', 'Schematic, not to scale']} />
          <div className={s.mapbox}>
            <CorridorMap />
            <div className={`${s.mono} ${s.mapCap}`}><span>Schematic, not to scale</span><span>One pad · One port · One coast · One business</span></div>
          </div>
          <p className={s.mapNote}><b>The geography is the story.</b> The rockets launch from one beach in Texas. The steel, the fuel, the money, the rules and the rivals come from everywhere on this map.</p>
        </section>

      </div>

      <section id="letters" className={s.toast}>
        <div className={s.wrap}>
          <SecHead n="06" title="Letters" what={['From readers in the space economy', 'Edited for length']} />
          {letters.length ? (
            <div className={s.letters}>
              {letters.slice(0, 6).map((l) => (
                <article key={l.id} className={s.letter}>
                  <h3 className={s.letterH}>{l.headline}</h3>
                  {l.body ? <p className={s.letterP}>{l.body.split('\n\n')[0]}</p> : null}
                  <p className={`${s.mono} ${s.letterBy}`}>{l.author ?? ''}{l.deck ? <> · {l.deck}</> : null}</p>
                </article>
              ))}
            </div>
          ) : null}
          <div className={s.writeIn}>
            <p className={s.writeP}>
              <b>Write to 78521.</b> If you build, fund, regulate, insure or launch in the space economy, we want to hear from you. The best letters run every week, edited for length. Include your name, title and city.
            </p>
            <a className={`${s.mono} ${s.writeBtn}`} href={LETTERS_MAIL}>Send a letter</a>
          </div>
        </div>
      </section>

      <section className={s.sub} aria-labelledby="zipSub">
        <div className={s.wrap}>
          <div className={s.subZip}>78521</div>
          <h2 id="zipSub" className={s.subH}>One postal code. The whole space economy. Every week.</h2>
          <p className={s.subP}>For the people who build it, fund it, regulate it and bet on it. One letter, from the ground.</p>
          <a className={`${s.mono} ${s.subBtn}`} href="https://cityage.com/subscribe">Get the letter</a>
        </div>
      </section>

      <footer className={s.wrap}>
        <div className={`${s.mono} ${s.under}`}>
          <span><b>Founding Underwriter</b> · One seat, open</span>
          <a href={UNDERWRITER_MAIL}>Underwrite 78521 →</a>
        </div>
        <div className={`${s.mono} ${s.foot}`}>
          <span><b>78521</b> · cityage.com/78521</span>
          <span>Published by CityAge · Intelligence for the Urban Planet</span>
          <span>26°N · 97°W</span>
        </div>
      </footer>
    </main>
  )
}

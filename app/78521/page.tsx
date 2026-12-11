import type { Metadata } from 'next'
import s from './zip.module.css'
import { StarbaseClock } from './starbase-clock'
import { Countdown } from './countdown'
import { getLaunches, getWeather, getTides } from './live-data'

export const revalidate = 1800

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric' })
const fmtTideTime = (t: string) => t.slice(11, 16)
const cToF = (c: number) => Math.round(c * 9 / 5 + 32)
const kmhToMph = (k: number) => Math.round(k / 1.609)

/**
 * 78521: The View From Starbase. A side page of cityage.com, black, standalone.
 * Figures marked [✓] are still being checked and must be filled before this page is linked anywhere.
 * No photograph until the photographer's permission is in hand.
 */
export const metadata: Metadata = {
  title: '78521: The View From Starbase | CityAge',
  description: 'Starbase, Brownsville and Boca Chica. The race to the stars, told from the ground. A weekly letter from CityAge.',
  robots: { index: false, follow: false },
}

const SECTIONS = [
  ['starbase', 'Starbase'],
  ['brownsville', 'Brownsville'],
  ['boca-chica', 'Boca Chica'],
  ['map', 'The Map'],
  ['ledger', 'The Ledger'],
  ['people', 'The People'],
] as const

function SecHead({ n, title, what }: { n: string; title: string; what: [string, string] }) {
  return (
    <div className={s.secHead}>
      <span className={s.secNum}>{n}</span>
      <h2 className={s.secH}>{title}</h2>
      <div className={`${s.mono} ${s.secWhat}`}>{what[0]}<br />{what[1]}</div>
    </div>
  )
}

function Brief({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <div className={s.brief}>
      <span className={`${s.mono} ${s.tag}`}>{tag}</span>
      <div><h4 className={s.h4}>{title}</h4><p className={s.briefP}>{text}</p></div>
    </div>
  )
}

function Panel({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <aside className={s.panel}>
      <div className={`${s.mono} ${s.panelH}`}>{title} <span className={s.gold}>■</span></div>
      {rows.map(([k, v]) => (
        <div key={k} className={s.rd}><span className={`${s.mono} ${s.rdK}`}>{k}</span><span className={s.rdV}>{v}</span></div>
      ))}
    </aside>
  )
}

export default async function Zip78521() {
  const [launches, weather, tides] = await Promise.all([getLaunches(), getWeather(), getTides()])
  const next = launches[0]
  const firm = next && next.status !== 'TBD'
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <div className={`${s.mono} ${s.topbar}`}>
          <span>Issue 01 <span className={s.gold}>●</span> [Date]</span>
          <span>Weekly · One read · Five minutes</span>
          <a href="https://cityage.com">CityAge</a>
        </div>

        <header>
          <div className={s.mast}>
            <div className={s.zip}>78521</div>
            <div className={`${s.mono} ${s.coords}`}>
              <strong>26°N&nbsp;&nbsp;97°W</strong>
              <span>Rio Grande delta · Texas</span>
            </div>
          </div>
          <h1 className={`${s.mono} ${s.view}`}>The View From Starbase<span className={s.cursor} aria-hidden="true">_</span></h1>
          <p className={s.tagline}><b>Starbase · Brownsville · Boca Chica.</b> <i>The race to the stars, told from the ground.</i></p>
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
          {SECTIONS.map(([id, label], i) => (
            <a key={id} href={`#${id}`}><span>0{i + 1} </span>{label}</a>
          ))}
        </div>
      </nav>

      <div className={s.wrap}>
        <div className={s.lead}>
          <div className={`${s.mono} ${s.kicker}`}>This week in the ZIP</div>
          <h2 className={s.h1}>A company is becoming a city. Nobody is covering it as one.</h2>
          <p className={s.stand}>Starbase voted itself into existence, then started annexing land and setting taxes. Twenty miles west, Brownsville is deepening its ship channel and building LNG trains. Between them: one beach, one highway, and the most consequential piece of ground in the space race.</p>
          <p className={`${s.mono} ${s.byline}`}>By <b>Miro Cernetig</b> · Every week · <b>78521</b></p>
        </div>

        <section id="starbase" className={s.section}>
          <SecHead n="01" title="Starbase" what={['The city being invented', 'Votes · Annexations · Taxes']} />
          <div className={s.cols}>
            <div>
              <h3 className={s.h3}>The newest city in Texas holds its meetings like a company town, because it is one</h3>
              <p className={s.p}>Starbase incorporated in 2025 on a lopsided vote. The mayor works for SpaceX. So do most of the voters. Now the city is doing what cities do: annexing land, setting a tax rate, and deciding who polices the roads its own trucks use.</p>
              <p className={s.p}>The space press covers the rockets. We cover the council agenda, because the agenda is where a launch site turns into a municipality, and a municipality is forever.</p>
              <div className={s.briefs}>
                <Brief tag="The vote" title="Annexation, round two" text="What changes on the ground: who collects the tax, who issues the permit, who answers the phone." />
                <Brief tag="The ask" title="How many launches a year?" text="The number SpaceX wants the FAA to approve, over a public beach next to a wildlife refuge. The number is the story." />
                <Brief tag="The money" title="A tax base of one" text="When a single company is the city, the budget is a negotiation with itself. We read the filings so you don't have to." />
              </div>
            </div>
            <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
              <Panel title="Next from the pad" rows={launches.length ? launches.map((l) => [fmtDate(l.net), `${l.name.replace(/^Starship \| /, '')}${l.status === 'TBD' ? ' (TBD)' : ''}`] as [string, string]) : [['Schedule', 'None listed']]} />
              <Panel title="Starbase, in numbers" rows={[['Incorporated', '2025'], ['Incorporation vote', '[✓]'], ['Launches / yr, now', '[✓]'], ['Launches / yr, asked', '[✓]']]} />
            </div>
          </div>
        </section>

        <section id="brownsville" className={s.section}>
          <SecHead n="02" title="Brownsville" what={['The working city', 'Port · LNG · Border']} />
          <div className={s.cols}>
            <div>
              <h3 className={s.h3}>The rockets get the cameras. The port gets the money.</h3>
              <p className={s.p}>Brownsville was a working city long before anyone stacked steel on the beach. Its ship channel is being deepened. LNG trains are rising on the far bank. Across the river sits Matamoros, which makes this a border economy as much as a space one.</p>
              <p className={s.p}>Every launch is a headline. Every cargo is a payroll. This section follows the payroll.</p>
              <div className={s.briefs}>
                <Brief tag="The port" title="Deeper water" text="A deeper channel puts Brownsville in a different class of port. Who berths here now, and what they carry, week by week." />
                <Brief tag="Energy" title="Trains on the river" text="Rio Grande LNG is one of the largest construction sites in America. Steel, welders, and a first cargo that will reprice the delta." />
                <Brief tag="The border" title="Matamoros is half the story" text="Trade, labour and family cross the river daily. A letter about this ZIP that ignores the far bank isn't about this place." />
              </div>
            </div>
            <Panel title="Brownsville, in numbers" rows={[['Channel depth', '[✓] ft'], ['LNG trains building', '[✓]'], ['River', 'Rio Grande'], ['Across it', 'Matamoros']]} />
          </div>
        </section>

        <section id="boca-chica" className={s.section}>
          <SecHead n="03" title="Boca Chica" what={['The ground', 'Beach · Environment · First people']} />
          <div className={s.cols}>
            <div>
              <h3 className={s.h3}>Before the towers, there was a beach, a village, and the people who were there first</h3>
              <p className={s.p}>Boca Chica is where Highway 4 runs out of road. A small village stood here; most of it was bought out. The beach is public, the closures are frequent, and the scrubland around the pads is refuge: nesting ground, tidal flat, the last wild edge of Texas.</p>
              <p className={s.p}>This section keeps the receipts: beach access, the environment, and the people who knew this place before it had a ZIP code worth printing.</p>
            </div>
            <Panel title="Boca Chica, in numbers" rows={[['Highway', 'TX-4'], ['Water', 'Gulf of Mexico'], ['Mouth of', 'Rio Grande']]} />
          </div>
        </section>

        <section id="map" className={s.section}>
          <SecHead n="04" title="The Map" what={['Same map, every issue', 'Until you can draw it']} />
          <div className={s.mapbox}>
            <svg viewBox="0 0 960 430" role="img" aria-label="Schematic map of the Rio Grande delta: Brownsville and the ship channel in the west, Highway 4 running east to Starbase and Boca Chica Beach, the Rio Grande along the south, the Gulf of Mexico in the east">
              <defs><pattern id="zipHatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="9" stroke="#2A2824" strokeWidth="1.4" /></pattern></defs>
              <rect x="800" y="0" width="160" height="430" fill="url(#zipHatch)" />
              <line x1="800" y1="0" x2="800" y2="430" stroke="#F2EEE4" strokeWidth="2" />
              <text x="884" y="215" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="13" letterSpacing="3" fill="#B8B2A4" transform="rotate(90 884 215)">GULF OF MEXICO</text>
              <path d="M0 372 C 180 352, 330 388, 520 366 S 760 392, 800 384" fill="none" stroke="#F2EEE4" strokeWidth="2.4" />
              <text x="330" y="414" fontFamily="JetBrains Mono, monospace" fontSize="12" letterSpacing="3" fill="#B8B2A4">RIO GRANDE →</text>
              <text x="330" y="340" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="2" fill="#8A8475">MEXICO · MATAMOROS ↓</text>
              <path d="M120 300 C 300 250, 520 190, 800 128" fill="none" stroke="#F2EEE4" strokeWidth="2" strokeDasharray="10 6" />
              <text x="420" y="192" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="2.5" fill="#B8B2A4" transform="rotate(-11 420 192)">SHIP CHANNEL</text>
              <path d="M120 318 C 340 300, 580 282, 800 268" fill="none" stroke="#C5A059" strokeWidth="3" />
              <text x="448" y="314" fontFamily="JetBrains Mono, monospace" fontSize="11.5" letterSpacing="2.5" fill="#C5A059" fontWeight="600">HIGHWAY 4</text>
              <rect x="72" y="262" width="96" height="74" fill="none" stroke="#F2EEE4" strokeWidth="2" />
              <text x="120" y="296" textAnchor="middle" fontFamily="Newsreader, serif" fontWeight="700" fontSize="16" fill="#F2EEE4">BROWNS-</text>
              <text x="120" y="315" textAnchor="middle" fontFamily="Newsreader, serif" fontWeight="700" fontSize="16" fill="#F2EEE4">VILLE</text>
              <circle cx="168" cy="300" r="5" fill="#C5A059" />
              <text x="120" y="240" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="2" fill="#B8B2A4">PORT · LNG</text>
              <circle cx="742" cy="272" r="6" fill="#C5A059" />
              <path d="M742 272 L742 208 M728 208 L756 208" stroke="#F2EEE4" strokeWidth="2.4" />
              <text x="742" y="188" textAnchor="middle" fontFamily="Newsreader, serif" fontWeight="700" fontSize="17" fill="#F2EEE4">STARBASE</text>
              <text x="786" y="238" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="2" fill="#B8B2A4">BOCA CHICA</text>
              <text x="786" y="254" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="10.5" letterSpacing="2" fill="#B8B2A4">BEACH</text>
              <path d="M40 66 L40 26 M31 38 L40 24 L49 38" fill="none" stroke="#F2EEE4" strokeWidth="2" />
              <text x="40" y="88" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#F2EEE4">N</text>
            </svg>
            <div className={`${s.mono} ${s.mapCap}`}><span>Schematic, not to scale</span><span>One highway · One channel · One river · One beach</span></div>
          </div>
          <p className={s.mapNote}><b>The geography is the story.</b> Everything in this letter happens between a ship channel, a two-lane highway and the mouth of a river. We print the same map every week until you can draw the delta from memory.</p>
        </section>

        <section id="ledger" className={s.section}>
          <SecHead n="05" title="The Ledger" what={['Deals · Permits · Contracts', 'One line each']} />
          <div className={s.ledger}>
            {[
              ['Permit', 'FAA launch licence', '[latest request and status]', '[✓]'],
              ['Annexation', 'City of Starbase', '[acres and date]', '[✓]'],
              ['Dredging', 'Port of Brownsville', '[channel deepening status]', '[✓]'],
              ['Construction', 'Rio Grande LNG', '[trains under construction]', '[✓]'],
              ['Access', 'Boca Chica Beach', 'closures and reopenings, logged every week', 'TX-4'],
            ].map(([kind, who, what, amt]) => (
              <div key={kind} className={s.row}>
                <span className={`${s.mono} ${s.tag}`}>{kind}</span>
                <span><b>{who}</b>: {what}</span>
                <span className={s.amt}>{amt}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="people" className={s.section}>
          <SecHead n="06" title="The People" what={['One profile per issue', 'From the ground']} />
          <div className={s.two}>
            <div>
              <p className={s.pull}>“[One line from this week&rsquo;s person, in their own words.]”</p>
              <p className={`${s.mono} ${s.byline}`}>Profile slot · one voice, every week</p>
            </div>
            <div>
              <p className={s.p}>A place is its people before it is its hardware. Each issue ends with one person who lives the delta: the welder on night shift, the shrimper working the channel, the teacher in Brownsville, the range officer who closes the beach.</p>
              <p className={s.p}>No executives on a stage. The ground truth, in their words.</p>
            </div>
          </div>
        </section>
      </div>

      <section className={s.sub} aria-labelledby="zipSub">
        <div className={s.wrap}>
          <div className={s.subZip}>78521</div>
          <h2 id="zipSub" className={s.subH}>One ZIP code. One letter a week. The whole delta.</h2>
          <p className={s.subP}>A company that became a city. A port becoming an energy hub. A public beach caught between them. Every week, from the ground.</p>
          <a className={`${s.mono} ${s.subBtn}`} href="https://cityage.com/subscribe">Get the letter</a>
        </div>
      </section>

      <footer className={s.wrap}>
        <div className={`${s.mono} ${s.foot}`}>
          <span><b>78521</b> · cityage.com/78521</span>
          <span>Published by CityAge · Intelligence for the Urban Planet</span>
          <span>26°N · 97°W</span>
        </div>
      </footer>
    </main>
  )
}

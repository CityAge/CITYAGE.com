'use client'

import { useEffect, useState, type FormEvent } from 'react'

/* Black and gold house bands for the homepage: live strip, 2%, Postal Code
   Editions, and the Sunday letter. Tokens per DECISIONS.md (house look). */

const ZONES: [string, string, boolean][] = [
  // name, IANA zone, shown on phones
  ['Vancouver', 'America/Vancouver', true],
  ['Ottawa', 'America/Toronto', true],
  ['Washington', 'America/New_York', false],
  ['Starbase', 'America/Chicago', true],
  ['Iqaluit', 'America/Iqaluit', false],
  ['London', 'Europe/London', false],
]

function timeIn(tz: string, d: Date) {
  try {
    return d.toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false })
  } catch {
    return '--:--'
  }
}

export function LiveStrip() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    const first = setTimeout(() => setNow(new Date()), 0)
    const t = setInterval(() => setNow(new Date()), 20000)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [])
  return (
    <div className="border-b border-[#2A2824]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-3 flex flex-wrap items-center gap-x-7 gap-y-2 font-mono text-[11px] md:text-[12px] uppercase tracking-[0.12em] text-[#B8B2A4]">
        <span className="text-[#C5A059] font-semibold">● Earth&rsquo;s two per cent, now</span>
        {ZONES.map(([name, tz, phone]) => (
          <span key={name} className={phone ? '' : 'max-md:hidden'}>
            {name} <b className="font-semibold text-[#F2EEE4]">{now ? timeIn(tz, now) : '--:--'}</b>
          </span>
        ))}
      </div>
    </div>
  )
}

export function TwoPerCent() {
  const figures: [string, string][] = [['100+', 'forums'], ['50', 'cities'], ['1,000+', 'speakers'], ['18,000', 'in the network']]
  return (
    <section className="border-t border-[#2A2824]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-14 md:py-20 flex flex-wrap items-center gap-x-14 gap-y-6">
        <div className="font-serif font-light leading-[0.8] tracking-[-0.05em] text-[#C5A059] text-[clamp(96px,22vw,260px)]">2%</div>
        <div className="flex-[1_1_360px] min-w-0">
          <p className="font-serif text-[clamp(24px,4vw,34px)] leading-[1.2] text-[#F2EEE4] m-0">
            Earth&rsquo;s two per cent. Where human and financial capital meet.
          </p>
          <div className="flex flex-wrap gap-x-9 gap-y-3 mt-6 font-mono uppercase tracking-[0.12em] text-[12px] text-[#B8B2A4]">
            {figures.map(([n, l]) => (
              <span key={l}><b className="text-[22px] font-semibold tracking-normal text-[#F2EEE4]">{n}</b> {l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function PostalCodeEditions() {
  const eds = [
    { code: '78521', title: 'The View From Starbase', places: 'Starbase · Brownsville · Boca Chica', live: true, href: '/78521' },
    { code: 'X0A', title: 'The View From Iqaluit', places: 'Iqaluit · Baffin · the Eastern Arctic', live: false },
    { code: 'K1', title: 'The View From Ottawa', places: 'Parliament · the capital · the North’s front door', live: false },
  ]
  return (
    <section className="border-t border-[#2A2824]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-14">
        <div className="flex flex-wrap justify-between items-baseline gap-3 border-t-4 border-[#F2EEE4] pt-4 mb-7">
          <h2 className="font-serif text-[clamp(26px,4vw,34px)] font-semibold m-0">Postal Code Editions</h2>
          <span className="font-mono uppercase tracking-[0.12em] text-[12px] text-[#B8B2A4]">One place. One letter a week. From the ground.</span>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {eds.map((e) => {
            const inner = (
              <>
                <span className={`font-mono uppercase tracking-[0.12em] text-[11px] ${e.live ? 'text-[#C5A059]' : 'text-[#8A8475]'}`}>
                  {e.live ? '● Live now' : 'In preparation'}
                </span>
                <span className={`font-serif text-[56px] md:text-[64px] font-medium leading-[0.9] tracking-[-0.03em] ${e.live ? 'text-[#C5A059]' : 'text-[#F2EEE4]'}`}>{e.code}</span>
                <span className="font-mono uppercase tracking-[0.12em] text-[13px] text-[#F2EEE4]">{e.title}</span>
                <span className="font-serif text-[16px] text-[#B8B2A4]">{e.places}</span>
              </>
            )
            const cls = `flex flex-col gap-2 p-6 border ${e.live ? 'border-[#C5A059] hover:bg-[#141412] transition-colors' : 'border-[#3A3832]'}`
            return e.href ? <a key={e.code} href={e.href} className={cls}>{inner}</a> : <div key={e.code} className={cls}>{inner}</div>
          })}
        </div>
      </div>
    </section>
  )
}

export function SundayLetter() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    setStatus('submitting')
    try {
      const res = await fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      setStatus(res.ok ? 'done' : 'error')
    } catch {
      setStatus('error')
    }
  }
  return (
    <section className="border-t border-[#2A2824]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12 md:py-16 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
        <div className="min-w-0">
          <span className="font-mono uppercase tracking-[0.12em] text-[12px] text-[#C5A059]">Every Sunday</span>
          <h2 className="font-serif text-[clamp(26px,4vw,34px)] font-medium leading-tight mt-2 mb-0">
            The Urban Planet. <i className="text-[#B8B2A4]">A Sunday letter.</i>
          </h2>
        </div>
        {status === 'done' ? (
          <p role="status" className="font-serif text-[20px] text-[#F2EEE4]">You&rsquo;re on the list. See you Sunday.</p>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-[0_1_520px] w-full min-w-0 flex-wrap gap-3">
            <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <label htmlFor="letter-email" className="sr-only">Your email</label>
            <input
              id="letter-email" type="email" name="email" required maxLength={320} autoComplete="email" inputMode="email"
              placeholder="Your email"
              className="flex-[1_1_240px] min-w-0 h-12 bg-transparent border border-[#3A3832] px-4 font-serif text-[18px] text-[#F2EEE4] placeholder:text-[#8A8475] outline-none focus:border-[#C5A059]"
            />
            <button
              type="submit" disabled={status === 'submitting'}
              className="h-12 px-7 bg-[#C5A059] text-[#0B0B0A] text-[12px] font-black tracking-[0.15em] uppercase hover:bg-[#F2EEE4] transition-colors disabled:opacity-50"
            >
              {status === 'submitting' ? 'Saving' : 'Subscribe'}
            </button>
            {status === 'error' ? <p role="alert" className="w-full font-serif text-[15px] text-[#F2EEE4]">That didn&rsquo;t go through. Please try again.</p> : null}
          </form>
        )}
      </div>
    </section>
  )
}

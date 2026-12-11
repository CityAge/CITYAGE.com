'use client'

import { useEffect, useState } from 'react'

/** "T− 19d 04h 12m" to a launch time, ticking each minute. Blank until mounted. */
export function Countdown({ iso }: { iso: string }) {
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    const first = setTimeout(() => setNow(Date.now()), 0)
    const t = setInterval(() => setNow(Date.now()), 30000)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [])
  if (now === null) return <>T−</>
  const ms = Date.parse(iso) - now
  if (!(ms > 0)) return <>Launch window open</>
  const d = Math.floor(ms / 86400000)
  const h = Math.floor((ms % 86400000) / 3600000)
  const m = Math.floor((ms % 3600000) / 60000)
  return <>T− {d}d {String(h).padStart(2, '0')}h {String(m).padStart(2, '0')}m</>
}

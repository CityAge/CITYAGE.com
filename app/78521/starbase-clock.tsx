'use client'

import { useEffect, useState } from 'react'

/** Starbase local time (US Central), ticking. Renders nothing until mounted, so server and browser agree. */
export function StarbaseClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    const first = setTimeout(() => setNow(new Date()), 0)
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => { clearTimeout(first); clearInterval(t) }
  }, [])
  if (!now) return <>--:--</>
  return (
    <>
      {now.toLocaleTimeString('en-US', { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', hour12: false })}
    </>
  )
}

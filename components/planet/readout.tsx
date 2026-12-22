'use client'

import { useEffect, useState } from 'react'

/** The reader's latitude: changes as they scroll down the planet. */
export function Readout({ className }: { className: string }) {
  const [where, setWhere] = useState<string | null>(null)
  useEffect(() => {
    const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-where]'))
    let frame = 0
    const read = () => {
      frame = 0
      const line = window.innerHeight * 0.55
      let now: string | null = null
      for (const stop of stops) if (stop.getBoundingClientRect().top < line) now = stop.dataset.where || null
      setWhere(now)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read) }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [])
  return <div className={className} data-on={Boolean(where)} aria-hidden="true">{where}</div>
}

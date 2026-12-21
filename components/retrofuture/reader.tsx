'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Image from '@/components/site-image'
import { LOGO_WHITE } from '@/components/magazine-header-chrome'
import home from './home.module.css'
import styles from './reader.module.css'

const mode = 'cityage-reader-night'

export function Reader({ children, tagline = 'Intelligence for The Urban Planet' }: { children: ReactNode; tagline?: string }) {
  const [night, setNight] = useState(false)
  const [size, setSize] = useState(0)
  const [compact, setCompact] = useState(false)
  const mast = useRef<HTMLElement>(null)

  useEffect(() => {
    try { setNight(localStorage.getItem(mode) === 'true') } catch { /* Private browsing */ }
    const observer = new IntersectionObserver(([entry]) => setCompact(entry.boundingClientRect.bottom <= 0))
    if (mast.current) observer.observe(mast.current)
    return () => observer.disconnect()
  }, [])

  function toggle() {
    setNight(!night)
    try { localStorage.setItem(mode, String(!night)) } catch { /* Keep this tab's choice */ }
  }

  const mark = <Image src={LOGO_WHITE} alt="CityAge" width={517} height={119} unoptimized loading="eager" />
  return (
    <div className={home.page + ' ' + styles.reader} data-light={!night} style={{ '--adjust': size + 'px' } as CSSProperties}>
      <div className={home.dock} data-compact={compact}>
        <nav className={home.bar + ' ' + styles.bar} aria-label="Reading controls">
          <a href="/" className={styles.back}><span aria-hidden="true">⟵</span>Front page</a>
          {compact && <a href="/" className={home.mini + ' ' + styles.small}>{mark}</a>}
          <div className={styles.tools}>
            <button aria-label="Smaller text" disabled={size <= -2} onClick={() => setSize(size - 2)}>A−</button>
            <button aria-label="Larger text" disabled={size >= 6} onClick={() => setSize(size + 2)}>A+</button>
            <button aria-label="Night mode" aria-pressed={night} onClick={toggle}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.4">
                <circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18Z"/>
              </svg>
            </button>
          </div>
        </nav>
      </div>
      <header ref={mast} className={home.mast + ' ' + styles.mast}>
        <div className={home.mark}><a href="/">{mark}</a></div>
        <p>{tagline}</p>
      </header>
      {children}
    </div>
  )
}

'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Image from '@/components/site-image'
import { LOGO_WHITE } from '@/components/magazine-header-chrome'
import styles from './home.module.css'

const preference = 'cityage-home-appearance'

export function FrontPage({ menu, children }: { menu: ReactNode; children: ReactNode }) {
  const [light, setLight] = useState(false)
  const [compact, setCompact] = useState(false)
  const mark = useRef<HTMLHeadingElement>(null)
  const contents = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const readPreference = () => {
      try { setLight(localStorage.getItem(preference) === 'light') } catch { /* Use the default. */ }
    }
    readPreference()
    const observer = new IntersectionObserver(([entry]) => setCompact(entry.boundingClientRect.bottom <= 0))
    if (mark.current) observer.observe(mark.current)
    window.addEventListener('storage', readPreference)
    return () => {
      window.removeEventListener('storage', readPreference)
      observer.disconnect()
    }
  }, [])

  function togglePaper() {
    setLight(!light)
    try { localStorage.setItem(preference, light ? 'dark' : 'light') } catch { /* Keep the in-page choice. */ }
  }

  return (
    <div id="home" className={styles.page} data-light={light}>
      <a className={styles.skip} href="#cover">Skip to stories</a>
      <div className={styles.dock} data-compact={compact}>
        <nav className={styles.bar} aria-label="Main">
          <button aria-label="Open menu" aria-haspopup="dialog" onClick={() => contents.current?.showModal()}>
            <svg aria-hidden="true" viewBox="0 0 22 18" width="21" height="18" stroke="currentColor" strokeWidth="1.6">
              <path d="M0 3h22M0 9h22M0 15h15" />
            </svg>
          </button>
          <a href="#events">Events</a>
          <a href="/studio">Studio</a>
          <a href="/people">People</a>
          {compact && <a className={styles.mini} href="#home"><Image src={LOGO_WHITE} alt="CityAge home" width={124} height={29} unoptimized /></a>}
          <a href="/search" aria-label="Search">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="10" cy="10" r="7.4"/><path d="m15.5 15.5 6 6"/>
            </svg>
          </a>
          <a className={styles.subscribe} href="/subscribe">Subscribe</a>
        </nav>
      </div>
      <dialog ref={contents} className={styles.menu} aria-label="Contents"
        onClick={e => {
          if (e.target === e.currentTarget || (e.target as Element).closest('a')) contents.current?.close()
        }}>
        <div>
          <button className={styles.close} aria-label="Close menu" onClick={() => contents.current?.close()}>×</button>
          {menu}
          <button type="button" className={styles.appearance} aria-pressed={light} onClick={togglePaper}>
            Light mode <span aria-hidden="true">{light ? 'On' : 'Off'}</span>
          </button>
        </div>
      </dialog>
      <header className={styles.mast}>
        <h1 ref={mark}><Image src={LOGO_WHITE} width={517} height={119} alt="CityAge" unoptimized loading="eager" /></h1>
        <p>Intelligence for The Urban Planet</p>
      </header>
      {children}
    </div>
  )
}

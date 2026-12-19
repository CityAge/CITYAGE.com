'use client'

import { useRef, useState } from 'react'
import Image from '@/components/site-image'
import Link from 'next/link'
import styles from './gallery.module.css'

export type Panel = {
  slug: string
  title: string
  art: string
  alt: string
  caption?: string
  detail?: string
}

function Arrow({ back = false }: { back?: boolean }) {
  return <svg aria-hidden="true" width="32" height="18" viewBox="0 0 32 18" fill="none"
    stroke="currentColor" strokeWidth="1.25" style={{ transform: back ? 'rotate(180deg)' : undefined }}>
    <path d="M1 9h29m-7-7 7 7-7 7"/>
  </svg>
}

export default function Gallery({ panels }: { panels: Panel[] }) {
  const [index, setIndex] = useState(0)
  const heading = useRef<HTMLDivElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const viewer = useRef<HTMLDialogElement>(null)
  const start = useRef<{ x: number; y: number } | null>(null)
  const item = panels[index]
  const count = panels.length
  function select(next: number) {
    const n = (next + count) % count
    setIndex(n)
    const top = heading.current?.getBoundingClientRect().top
    if (top !== undefined && top < 56) window.scrollBy(0, top - 60)
    const rail = strip.current
    const thumb = rail?.children[n] as HTMLElement | undefined
    if (rail && thumb) rail.scrollLeft = thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2
  }
  if (!item) return null
  return <section className={styles.collection} aria-label="Cartoons" aria-roledescription="carousel"
    onKeyDown={event => {
      if (event.altKey || event.metaKey || event.ctrlKey || viewer.current?.open) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      const n = (index + (event.key === 'ArrowLeft' ? -1 : 1) + count) % count
      select(n)
      if (strip.current?.contains(event.target as Node))
        (strip.current.children[n] as HTMLElement).focus({ preventScroll: true })
    }}>
    <div ref={heading} className={styles.heading}>
      {count > 1 && <button type="button" aria-label="Previous cartoon" onClick={() => select(index - 1)}><Arrow back /></button>}
      <h2 aria-live="polite" aria-atomic="true">{item.title}<span className="sr-only">, {index + 1} of {count}</span></h2>
      {count > 1 && <button type="button" aria-label="Next cartoon" onClick={() => select(index + 1)}><Arrow /></button>}
    </div>
    <figure onTouchStart={e => {
      const touch = e.touches[0]
      start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    }} onTouchCancel={() => { start.current = null }} onTouchEnd={e => {
      const origin = start.current
      start.current = null
      if (!origin || e.touches.length) return
      const dx = e.changedTouches[0].clientX - origin.x
      const dy = e.changedTouches[0].clientY - origin.y
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) select(index + (dx < 0 ? 1 : -1))
    }}>
      <button className={styles.enlarge} aria-label={'Enlarge ' + item.title} aria-haspopup="dialog"
        onClick={() => viewer.current?.showModal()}>
        <Image key={item.slug} src={item.art} alt={item.alt} sizes="(max-width: 800px) 96vw, 760px" fill loading="eager" draggable={false}/>
      </button>
      <figcaption>
        {item.caption && <p>{item.caption}</p>}
        <div className={styles.credit}>
          <a href="https://x.com/MiroC"><i>Miro</i> · @MiroC</a>
          {item.detail && <Link href={item.detail}>Behind the cartoon →</Link>}
        </div>
      </figcaption>
    </figure>
    {count > 1 && <div className={styles.strip} ref={strip} role="group" aria-label="Choose a cartoon">
      {panels.map((panel, n) => <button key={panel.slug} onClick={() => select(n)}
        aria-label={panel.title} title={panel.title} aria-pressed={n === index}>
        <Image src={panel.art} alt="" fill sizes="74px" draggable={false} />
      </button>)}
    </div>}
    {count > 1 && <div hidden aria-hidden="true">
      {[panels[(index + 1) % count], panels[(index + count - 1) % count]].map((adjacent, n) =>
        <Image key={n} src={adjacent.art} alt="" width={760} height={600}
          sizes="(max-width: 800px) 96vw, 760px" loading="eager" fetchPriority="low" />)}
    </div>}
    <dialog ref={viewer} className={styles.viewer} aria-label={item.title} onClick={e => {
      if (e.target === e.currentTarget) viewer.current?.close()
    }}>
      <button onClick={() => viewer.current?.close()}>Close ×</button>
      <Image src={item.art} alt={item.alt} width={1300} height={1400} unoptimized />
      {item.caption && <p>{item.caption}</p>}
    </dialog>
  </section>
}

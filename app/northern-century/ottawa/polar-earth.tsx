'use client'

import { useState } from 'react'
import s from './polar-earth.module.css'

const art = '/retrofuture'

/**
 * The Earth from directly above the North Pole, turning slowly (Miro, 21 Dec 2026).
 * Straight down on the pole, one turn of the planet is one turn of a flat picture, so this is two
 * images rotated in CSS: NASA Blue Marble land and sea, and our own clouds drifting a little faster.
 * The light, the glow and the Arctic Circle stay still while the Earth turns beneath them.
 */
export function PolarEarth({ label }: { label: string }) {
  const [paused, setPaused] = useState(false)
  return (
    <div className={s.sky} data-paused={paused}>
      <div className={s.globe} role="img" aria-label={label}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.earth} alt="" width={2000} height={2000} fetchPriority="high"
          src={`${art}/polar-earth-1000.webp`} srcSet={`${art}/polar-earth-1000.webp 1000w, ${art}/polar-earth-2000.webp 2000w`} sizes="(max-width: 720px) 126vw, min(86vw, 1080px)" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.clouds} alt="" width={1400} height={1400}
          src={`${art}/polar-clouds-800.webp`} srcSet={`${art}/polar-clouds-800.webp 800w, ${art}/polar-clouds-1400.webp 1400w`} sizes="(max-width: 720px) 126vw, min(86vw, 1080px)" />
        <span className={s.light} />
        {/* 66.5° N sits at 63.6% of the way from the pole to the horizon in this view. */}
        <svg className={s.circle} viewBox="-500 -500 1000 1000" aria-hidden="true">
          <circle r="318.2" />
          <path id="arctic-circle" d="M-318.2 0A318.2 318.2 0 0 1 318.2 0" />
          <text dy="-9"><textPath href="#arctic-circle" startOffset="75%" textAnchor="middle">ARCTIC CIRCLE 66.5° N</textPath></text>
        </svg>
      </div>
      <button type="button" className={s.pause} onClick={() => setPaused(!paused)} aria-label={paused ? 'Let the Earth turn' : 'Pause the turning Earth'}>
        <svg viewBox="0 0 12 12" aria-hidden="true">{paused ? <path d="M3 1.5v9l7-4.5z" /> : <path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" />}</svg>
      </button>
    </div>
  )
}

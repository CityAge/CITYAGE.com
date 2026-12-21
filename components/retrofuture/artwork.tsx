import Image from '@/components/site-image'
import styles from './home.module.css'

export function Orbit() {
  return (
    <svg aria-hidden="true" width="21" height="16" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="1.1">
      <g transform="rotate(-28 12 9)">
        <circle r="7" cx="12" cy="9"/><ellipse cx="12" cy="9" rx="12" ry="3"/><circle cx="23.4" cy="9.7" r="1.25" fill="currentColor"/>
      </g>
    </svg>
  )
}

export function Globe() {
  const rings = [14, 29, 44, 58, 71, 82, 89]
  return (
    <svg className={styles.globe} viewBox="-170 -100 340 200" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth=".65" transform="rotate(-19)">
        <circle r="92"/>
        {rings.map(r => <g key={r}><ellipse rx={r} ry="92"/><ellipse ry={r} rx="92"/></g>)}
      </g>
      <path fill="#c9341d" stroke="#eddfc5" strokeWidth="2" d="M0-76L14-47 30-56 23-11 43-33 47-22 70-26 63-3 74 1 37 31 41 45 3 40 4 70 -4 70 -3 40 -41 45 -37 31 -74 1 -63-3 -70-26 -47-22 -43-33 -23-11 -30-56 -14-47Z"/>
    </svg>
  )
}

/** A speaker's portrait inside drawn orbit rings. */
export function Portrait({ src }: { src: string }) {
  return (
    <div className={styles.portrait}>
      <svg aria-hidden="true" viewBox="0 0 240 120" fill="none" stroke="currentColor" strokeWidth=".7">
        <g transform="rotate(-18 120 60)">
          {[68, 80, 94, 108, 123].map(r => <ellipse key={r} cx="120" cy="60" rx={r} ry={42 + r / 10}/>)}
          <circle cx="24" cy="33" fill="currentColor" r="3.5"/><circle cx="220" cy="79" fill="currentColor" r="2.6"/>
        </g>
      </svg>
      <Image src={src} alt="" width={76} height={86} unoptimized />
    </div>
  )
}

export function Compass() {
  return (
    <svg aria-hidden="true" width="26" height="26" viewBox="-22 -22 44 44" fill="none" stroke="currentColor">
      <circle r="16"/><circle r="13"/>
      <path d="M-13-13 13 13M13-13-13 13M0-21 3-3 21 0 3 3 0 21-3 3-21 0-3-3Z"/>
      <path d="M0-21V21M-21 0H21"/>
    </svg>
  )
}

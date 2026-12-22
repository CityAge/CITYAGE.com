import Image from '@/components/site-image'
import type { ReactNode } from 'react'
import styles from './reader.module.css'

// Only assign a portrait to an identified contributor. A story's subject is not its author.
const contributors = new Map([
  ['miro cernetig', { name: 'Miro Cernetig', photo: '/miro-cernetig.png', role: 'Publisher, CityAge', crop: styles.miro }],
])

/** A contributor's portrait inside the orbit rings. Nothing is drawn for someone we have no portrait of. */
export function ContributorPortrait({ name }: { name?: string | null }) {
  const person = contributors.get(name?.trim().toLowerCase() ?? '')
  if (!person) return null
  return (
    <div className={styles.portrait} aria-hidden="true">
      <svg viewBox="0 0 132 96" fill="none">
        <g transform="rotate(-22 66 48)" stroke="currentColor" strokeWidth=".85">
          <ellipse cx="66" cy="48" rx="66" ry="29"/>
          <ellipse cx="66" cy="48" rx="57" ry="37"/>
          <circle fill="currentColor" cx="9" cy="33.4" r="2.6"/>
          <circle fill="currentColor" cx="123" cy="62.6" r="1.8"/>
        </g>
      </svg>
      <span className={styles.face}>
        <Image className={person.crop} src={person.photo} alt="" width={200} height={200} />
      </span>
    </div>
  )
}

export const contributorRole = (name?: string | null) => contributors.get(name?.trim().toLowerCase() ?? '')?.role

export function Byline({ author, interview = false, children }: {
  author?: string | null
  interview?: boolean
  children: ReactNode
}) {
  const name = author?.trim()
  const person = contributors.get(name?.toLowerCase() ?? '')
  return (
    <div className={styles.byline}>
      {name && (
        <div className={person ? styles.contributor : styles.signature}>
          <ContributorPortrait name={name} />
          <div className={styles.credit}>
            <span>{interview ? 'Interview by' : 'By'}</span> <strong>{person?.name ?? name}</strong>
            {person && <small>{person.role}</small>}
          </div>
        </div>
      )}
      <div className={styles.details}>{children}</div>
    </div>
  )
}

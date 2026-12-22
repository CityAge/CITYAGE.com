'use client'

import { useEffect, useState, type ReactNode } from 'react'

/** Wraps a banner so a reader can close it; the choice is remembered in their browser. */
export function Dismissible({ id, className, closeClassName, children }: { id: string; className: string; closeClassName: string; children: ReactNode }) {
  const key = `cityage-closed-${id}`
  const [closed, setClosed] = useState(false)
  useEffect(() => {
    const read = () => {
      try { setClosed(localStorage.getItem(key) === 'yes') } catch { /* Show it. */ }
    }
    read()
  }, [key])
  if (closed) return null
  return (
    <aside className={className} aria-label="Next event">
      {children}
      <button type="button" className={closeClassName} aria-label="Close banner" onClick={() => {
        setClosed(true)
        try { localStorage.setItem(key, 'yes') } catch { /* Closed for this visit. */ }
      }}>×</button>
    </aside>
  )
}

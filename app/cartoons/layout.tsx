'use client'

import { useSelectedLayoutSegment } from 'next/navigation'
import { Reader } from '@/components/retrofuture/reader'
import { MagazineFooter } from '@/components/magazine-footer'
import s from '@/components/retrofuture/cartoon.module.css'

export default function CartoonLayout({ children }: { children: React.ReactNode }) {
  const archive = useSelectedLayoutSegment() === null
  return <Reader tagline={archive ? 'Humor from The Urban Planet' : undefined}>
    <main className={s.gallery}>{children}</main>
    <MagazineFooter showTagline={!archive} />
  </Reader>
}

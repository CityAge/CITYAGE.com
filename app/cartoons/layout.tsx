import { Reader } from '@/components/retrofuture/reader'
import { MagazineFooter } from '@/components/magazine-footer'
import s from '@/components/retrofuture/cartoon.module.css'

export default function CartoonLayout({ children }: { children: React.ReactNode }) {
  return <Reader>
    <main className={s.gallery}>{children}</main>
    <MagazineFooter />
  </Reader>
}

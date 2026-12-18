import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cartoons } from '@/lib/cartoons'
import { Drawing } from '@/components/retrofuture/cartoon'
import s from '@/components/retrofuture/cartoon.module.css'
import Share from './share'

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() {
  return cartoons.map(({ slug }) => ({ slug }))
}

async function findCartoon({ params }: Props) {
  const { slug } = await params
  return cartoons.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata(props: Props) {
  const item = await findCartoon(props)
  const title = item.title + ' — CityAge Cartoons'
  const description = item.caption + ' A cartoon by ' + item.author
  const origin = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
    ? 'https://' + process.env.VERCEL_URL : ''
  const images = [{ url: origin + item.social, width: 1080, height: 1350, alt: item.alt + ' ' + item.caption }]
  return { title, description, robots: { index: false },
    openGraph: { title, description, images },
    twitter: { card: 'summary_large_image' as const, title, description, images, creator: '@' + item.handle } }
}

export default async function CartoonPage(props: Props) {
  const item = await findCartoon(props)
  const position = cartoons.indexOf(item)
  const newer = cartoons[position - 1]
  const older = cartoons[position + 1]
  return <article>
    <Link href="/cartoons" className={s.label}>← CityAge Cartoons</Link>
    <h1>{item.title}</h1>
    <Drawing item={item} />
    <aside className={s.context}>
      <h2 className={s.label}>Behind the cartoon</h2>
      <p>{item.story} <a href={item.url}>Read the story in {item.source} ↗</a></p>
    </aside>
    <Share item={item} />
    {(older || newer) && <nav className={s.tools} aria-label="Browse cartoons">
      {older && <Link href={'/cartoons/' + older.slug}>← Older cartoon</Link>}
      {newer && <Link href={'/cartoons/' + newer.slug}>Newer cartoon →</Link>}
    </nav>}
  </article>
}

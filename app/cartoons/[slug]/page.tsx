import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fetchCartoons, hasPage } from '@/lib/cartoons'
import { Drawing } from '@/components/retrofuture/cartoon'
import s from '@/components/retrofuture/cartoon.module.css'
import Share from './share'

export const revalidate = 60

type Props = { params: Promise<{ slug: string }> }

/** The cartoons with their own page, newest first, and the one asked for. */
async function findCartoon({ params }: Props) {
  const { slug } = await params
  const list = (await fetchCartoons()).filter(hasPage)
  const item = list.find(cartoon => cartoon.slug === slug)
  if (!item) notFound()
  return { item, list }
}

export async function generateMetadata(props: Props) {
  const { item } = await findCartoon(props)
  const title = item.title + ' — CityAge Cartoons'
  const description = (item.caption ?? '') + ' A cartoon by ' + item.author
  const origin = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL
    ? 'https://' + process.env.VERCEL_URL : ''
  const picture = item.social ?? item.art
  const src = picture.startsWith('/') ? origin + picture : picture
  const images = [{ url: src, width: 1080, height: 1350, alt: item.alt + ' ' + (item.caption ?? '') }]
  return { title, description, robots: { index: false },
    openGraph: { title, description, images },
    twitter: { card: 'summary_large_image' as const, title, description, images,
      creator: item.handle ? '@' + item.handle : undefined } }
}

export default async function CartoonPage(props: Props) {
  const { item, list } = await findCartoon(props)
  const position = list.indexOf(item)
  const newer = list[position - 1]
  const older = list[position + 1]
  return <article>
    <Link href="/cartoons" className={s.label}>← CityAge Cartoons</Link>
    <h1>{item.title}</h1>
    <Drawing item={item} />
    {item.story && <aside className={s.context}>
      <h2 className={s.label}>Behind the cartoon</h2>
      <p>{item.story} {item.url && item.source && <a href={item.url}>Read the story in {item.source} ↗</a>}</p>
    </aside>}
    <Share item={item} />
    {(older || newer) && <nav className={s.tools} aria-label="Browse cartoons">
      {older && <Link href={'/cartoons/' + older.slug}>← Older cartoon</Link>}
      {newer && <Link href={'/cartoons/' + newer.slug}>Newer cartoon →</Link>}
    </nav>}
  </article>
}

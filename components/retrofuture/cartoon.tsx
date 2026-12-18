import Link from 'next/link'
import Image from '@/components/site-image'
import { cartoons, type Cartoon } from '@/lib/cartoons'
import s from './cartoon.module.css'

export function CartoonFeature() {
  const item = cartoons[0]
  if (!item) return null
  const href = '/cartoons/' + item.slug
  return <section className={s.feature} aria-label="The CityAge Cartoon">
    <a href={href} className={s.sketch} aria-label={item.title}>
      <Image src={item.art} alt={item.alt} width={1408} height={1510} sizes="208px" />
    </a>
    <div>
      <Link className={s.label} href="/cartoons">CityAge Cartoons</Link>
      <a href={href}>
        <p className={s.quote}>{item.caption}</p>
        <span className={s.label}>By {item.author}　↗</span>
      </a>
    </div>
  </section>
}

export function Drawing({ item, linked = false }: { item: Cartoon, linked?: boolean }) {
  const href = '/cartoons/' + item.slug
  const art = <>
    <Image className={s.art} src={item.art} alt={item.alt} width={1408} height={1510}
      sizes="(max-width: 600px) 94vw, 540px" loading="eager" />
    <p className={s.quote}>{item.caption}</p>
  </>
  return <figure>
    {linked ? <a href={href}>{art}</a> : art}
    <figcaption className={s.label}>
      <i>{item.author}</i> · <a href={'https://x.com/' + item.handle}>@{item.handle}</a>
      {linked && <a className={s.story} href={href}>Behind the cartoon →</a>}
    </figcaption>
  </figure>
}

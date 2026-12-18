import { cartoons } from '@/lib/cartoons'
import { Drawing } from '@/components/retrofuture/cartoon'
import s from '@/components/retrofuture/cartoon.module.css'

export const metadata = { title: 'CityAge Cartoons', robots: { index: false } }

export default function Archive() {
  return <>
    <h1>CityAge <i>Cartoons</i></h1>
    {cartoons.map(item => <article key={item.slug} className={s.entry}>
      <h2 className={s.label}><a href={'/cartoons/' + item.slug}>{item.title}</a></h2>
      <Drawing item={item} linked />
    </article>)}
  </>
}

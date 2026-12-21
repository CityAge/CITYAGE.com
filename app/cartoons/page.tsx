import { fetchCartoons, hasPage } from '@/lib/cartoons'
import Gallery from './gallery'

export const revalidate = 60
export const metadata = { title: 'CityAge Cartoons', robots: { index: false } }

export default async function Archive() {
  const cartoons = await fetchCartoons()
  return <>
    <h1 className="sr-only">Humor from The Urban Planet</h1>
    <Gallery panels={cartoons.map(item => ({
      slug: item.slug,
      title: item.title,
      art: item.art,
      alt: item.alt,
      caption: item.caption ?? undefined,
      detail: hasPage(item) ? '/cartoons/' + item.slug : undefined,
    }))} />
  </>
}

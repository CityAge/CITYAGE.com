import { cartoons } from '@/lib/cartoons'
import Gallery from './gallery'
import { signedPanels } from './panels'

export const metadata = { title: 'CityAge Cartoons', robots: { index: false } }

export default function Archive() {
  return <>
    <h1 className="sr-only">Humor from The Urban Planet</h1>
    <Gallery panels={[
      ...cartoons.map(({ slug, title, art, alt, caption }) => ({
        slug, title, art, alt, caption, detail: '/cartoons/' + slug,
      })),
      ...signedPanels,
    ]} />
  </>
}

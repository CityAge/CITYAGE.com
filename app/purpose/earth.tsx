'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Image from '@/components/site-image'
import s from '../house.module.css'

export function Earth() {
  const [full, setFull] = useState(false)
  const map = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = map.current!
    function position() {
      el.scrollLeft = full ? 0 : Math.max(0, el.scrollWidth * .351 - el.clientWidth / 2)
    }
    position()
    const observer = new ResizeObserver(position)
    observer.observe(el)
    return () => observer.disconnect()
  }, [full])

  return (
    <figure className={s.earth} data-full={full}>
      <div id="earth" ref={map} className={s.map} tabIndex={0} role="region" aria-label="Earth at night. Scroll horizontally to explore on a phone.">
        <Image src="/earth-lights.jpg" width={2560} height={1288} alt="City lights across the Earth at night" unoptimized priority />
      </div>
      <figcaption>
        The Earth at Night · NASA
        <button aria-controls="earth" aria-expanded={full} onClick={() => setFull(!full)}>
          {full ? 'Closer view ↙' : 'Full map ↗'}
        </button>
      </figcaption>
    </figure>
  )
}

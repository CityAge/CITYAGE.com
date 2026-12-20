'use client'

import { useState } from 'react'
import type { Cartoon } from '@/lib/cartoons'
import s from '@/components/retrofuture/cartoon.module.css'

export default function Share({ item }: { item: Cartoon }) {
  const [message, setMessage] = useState('')
  const link = () => window.location.origin + '/cartoons/' + item.slug
  async function copy() {
    try {
      await navigator.clipboard.writeText(link())
      setMessage('Link copied')
    } catch {
      setMessage(link())
    }
  }
  function share(platform: 'X' | 'LinkedIn') {
    const url = encodeURIComponent(link())
    const by = item.handle ? ' by @' + item.handle : ''
    const text = encodeURIComponent((item.caption ?? item.title) + by + ' for CityAge')
    window.open(platform === 'X' ? 'https://twitter.com/intent/tweet?text=' + text + '&url=' + url
      : 'https://www.linkedin.com/sharing/share-offsite/?url=' + url, '_blank', 'noopener,noreferrer')
  }
  return <div className={s.tools}>
    <button onClick={copy}>Copy link</button>
    <button onClick={() => share('LinkedIn')}>LinkedIn ↗</button>
    <button onClick={() => share('X')}>X ↗</button>
    {item.social && <a href={item.social} download={'CityAge-' + item.slug + '.png'}>Download social image ↓</a>}
    <span role="status">{message}</span>
  </div>
}

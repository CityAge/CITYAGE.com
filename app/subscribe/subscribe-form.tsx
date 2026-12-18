'use client'

import { useState, type FormEvent } from 'react'
import { MAGAZINE_LETTER_EMBED_SRC } from '@/lib/beehiiv'

type Status = 'idle' | 'submitting' | 'done' | 'validating' | 'awaiting_confirmation' | 'pending' | 'error'

export function SubscribeForm({ connected }: { connected: boolean }) {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'submitting') return
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    setStatus('submitting')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json()
      if (!res.ok || !body.ok) setStatus('error')
      else if (body.destination === 'beehiiv') setStatus('done')
      else if (body.destination === 'validating' || body.destination === 'awaiting_confirmation') {
        setStatus(body.destination)
      } else setStatus('pending')
    } catch {
      setStatus('error')
    }
  }

  const finish = (
    <a href={MAGAZINE_LETTER_EMBED_SRC} className="underline underline-offset-4" rel="noreferrer">
      Finish subscribing on Beehiiv
    </a>
  )
  if (status === 'done' || status === 'pending' || status === 'validating' || status === 'awaiting_confirmation') {
    return (
      <p role="status" className="font-serif text-[22px] leading-[1.75] text-[#F9F9F7]">
        {status === 'done' && 'You’re on the CityAge list. Look for The Urban Planet on Sunday.'}
        {status === 'validating' && 'Beehiiv is checking your address. Please check your inbox for an update.'}
        {status === 'awaiting_confirmation' && 'Check your inbox for a confirmation link to finish subscribing.'}
        {status === 'pending' && <>We saved your request. Your subscription is still unconfirmed. {finish}.</>}
      </p>
    )
  }

  return (
    <form method="post" action="/api/subscribe" onSubmit={onSubmit} className="space-y-8">
      <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="subscribe-email" className="block font-serif text-[18px] mb-2">
          Your email
        </label>
        <input
          id="subscribe-email"
          type="email"
          name="email"
          required
          maxLength={320}
          autoComplete="email"
          inputMode="email"
          placeholder="Email address"
          className="block w-full bg-transparent border-0 border-b border-[#F9F9F7]/45 px-0 py-2.5 font-serif text-[18px] text-[#F9F9F7] placeholder:text-[#F9F9F7]/70 outline-none focus:border-[#C5A059] focus:border-b-2"
        />
      </div>
      <div>
        <label htmlFor="subscribe-interests" className="block font-serif text-[18px] mb-2">
          What interests you? <span className="text-[#F9F9F7]/70">(optional)</span>
        </label>
        <textarea
          id="subscribe-interests"
          name="interests"
          rows={3}
          maxLength={2000}
          placeholder="A place, an issue or an idea you’d like us to explore."
          className="block w-full bg-transparent border-0 border-b border-[#F9F9F7]/45 px-0 py-3 font-serif text-[18px] leading-[1.6] text-[#F9F9F7] placeholder:text-[#F9F9F7]/70 placeholder:italic outline-none focus:border-[#C5A059] focus:border-b-2 resize-y"
        />
      </div>
      <p className="font-serif text-[15px] leading-[1.6] text-[#F9F9F7]/70">
        By subscribing, you ask to receive the CityAge newsletter by email.
      </p>
      {status === 'error' ? (
        <p role="alert" className="font-serif text-[16px] text-[#F9F9F7]">
          We couldn’t confirm your signup. Try again or use this link. {finish}.
        </p>
      ) : null}
      <noscript><p>For signup without JavaScript, use this link. {finish}.</p></noscript>
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="bg-[#C5A059] text-black px-8 py-3 text-[11px] font-black tracking-[0.15em] uppercase hover:bg-black hover:text-[#C5A059] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059] transition-colors disabled:opacity-50"
      >
        {status === 'submitting' ? 'Saving' : connected ? 'Subscribe' : 'Save request'}
      </button>
    </form>
  )
}

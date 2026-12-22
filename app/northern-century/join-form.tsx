'use client'

import { useState, type FormEvent } from 'react'
import s from './ottawa/event.module.css'
import h from './hub.module.css'

/** Email sign-up for the campaign. Uses the site's own subscribe door; the interest marks it as Northern. */
export function JoinForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setState('sending')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.get('email'), website: data.get('website'), interests: 'The Northern Century' }),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent') return <p className={s.thanks} role="status">Thank you. You’re on the list.</p>
  return (
    <form className={s.form} onSubmit={submit}>
      <label className={`${s.field} ${s.wide}`}><span>Email</span><input name="email" type="email" required autoComplete="email" maxLength={320} /></label>
      <label className={s.honey} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className={s.wide}><button className={s.button} type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Join the list'}</button></div>
      <p className={`${h.small} ${s.wide}`}>By joining, you ask to receive the CityAge newsletter by email. Unsubscribe anytime.</p>
      {state === 'error' && <p className={s.status} role="alert">That did not go through. Please try again, or write to info@cityage.com.</p>}
    </form>
  )
}

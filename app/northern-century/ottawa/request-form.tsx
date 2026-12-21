'use client'

import { useState, type FormEvent } from 'react'
import s from './event.module.css'

/**
 * The invitation request. It goes through the site's one door (/api/contact):
 * saved as a row in Supabase first, then emailed to info@cityage.com.
 */
export function RequestForm({ source, buttonLabel = 'Request your invitation' }: { source: string; buttonLabel?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          title: data.get('title'),
          organisation: data.get('organisation'),
          email: data.get('email'),
          message: data.get('message'),
          website: data.get('website'),
          subject: 'The Northern Century',
          source,
        }),
      })
      setState(res.ok ? 'sent' : 'error')
    } catch {
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <p className={s.thanks} role="status">
        Thank you. Your request is in. CityAge reviews every request and will reply personally.
      </p>
    )
  }

  return (
    <form className={s.form} onSubmit={submit}>
      <label className={`${s.field} ${s.wide}`}><span>Name</span><input name="name" required autoComplete="name" maxLength={200} /></label>
      <label className={s.field}><span>Title</span><input name="title" autoComplete="organization-title" maxLength={200} /></label>
      <label className={s.field}><span>Organization</span><input name="organisation" autoComplete="organization" maxLength={200} /></label>
      <label className={`${s.field} ${s.wide}`}><span>Email</span><input name="email" type="email" required autoComplete="email" maxLength={320} /></label>
      <label className={`${s.field} ${s.wide}`}><span>Why you would like to attend</span><textarea name="message" required maxLength={5000} /></label>
      <label className={s.honey} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className={s.wide}>
        <button className={s.button} type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : buttonLabel}
        </button>
      </div>
      {state === 'error' && (
        <p className={s.status} role="alert">
          Something went wrong and your request did not go through. Please try again, or write to info@cityage.com.
        </p>
      )}
    </form>
  )
}

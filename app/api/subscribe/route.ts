import { NextResponse } from 'next/server'
import { supabaseEnv } from '@/lib/supabase/env'

export async function POST(req: Request) {
  if (req.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  const origin = req.headers.get('origin')
  if (origin && origin !== new URL(req.url).origin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  if (req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return NextResponse.json({ error: 'Expected JSON' }, { status: 415 })
  }

  const reader = req.body?.getReader()
  if (!reader) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  let raw = ''
  let bytes = 0
  const decoder = new TextDecoder()
  let body: Record<string, unknown>
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 16384) {
        await reader.cancel()
        return NextResponse.json({ error: 'Request too large' }, { status: 413 })
      }
      raw += decoder.decode(value, { stream: true })
    }
    raw += decoder.decode()
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: 'Bad request' }, { status: 400 })
    }
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  } finally {
    reader.releaseLock()
  }

  // Discard honeypot submissions without storing an address.
  if (typeof body.website === 'string' && body.website.trim()) {
    return NextResponse.json({ ok: true })
  }
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const interests = typeof body.interests === 'string' ? body.interests.trim() : ''
  if (!email || email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Need a valid email.' }, { status: 400 })
  }
  if (interests.length > 2000) {
    return NextResponse.json({ error: 'Please keep interests under 2,000 characters.' }, { status: 400 })
  }

  // Collection only. A welcome email or mailing-list enrolment is a separate decision.
  const source = process.env.VERCEL_ENV === 'preview' ? 'preview-test' : 'subscribe'
  const supabase = supabaseEnv()
  let stored = false
  if (supabase) {
    try {
      const res = await fetch(`${supabase.url}/rest/v1/contact_submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabase.key,
          Authorization: `Bearer ${supabase.key}`,
          Prefer: 'return=minimal',
        },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          name: 'Subscribe',
          email,
          enquiry: 'Subscribe',
          source,
          message: JSON.stringify({
            kind: 'newsletter_signup',
            consent_text: 'By subscribing, you ask to receive the CityAge newsletter by email.',
            form_version: '2026-12-18-collection',
            interests: interests || null,
            signup_status: 'collected',
          }),
        }),
      })
      stored = res.ok
      if (!res.ok) console.error('[subscribe] storage rejected signup', res.status)
    } catch {
      console.error('[subscribe] storage failed')
    }
  }

  if (stored) return NextResponse.json({ ok: true, destination: 'saved' }, { status: 201 })
  return NextResponse.json({ error: 'Could not save signup.' }, { status: 503 })
}

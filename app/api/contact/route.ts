import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { createHash } from 'node:crypto'
import { fetchEventPage } from '@/lib/event-pages'
import { supabaseEnv } from '@/lib/supabase/env'

export const runtime = 'nodejs'

/**
 * The one door for every note on the site.
 *
 * 1. A row is written to contact_submissions first, every time. That row is the guarantee.
 * 2. Then the notification goes to info@cityage.com through Resend (RESEND_API_KEY,
 *    sent from CONTACT_FROM, default notes@cityage.com), falling back to Google
 *    Workspace SMTP (SMTP_USER / SMTP_PASS) only if no Resend key is set. Success or
 *    failure is recorded on the row (email_sent, email_error) with the service key,
 *    and a receipt in the server log allows follow-up even without database update access.
 * 3. An invitation request also gets a thank-you, in the words of its event_pages row
 *    (thanks_subject, thanks_text). A blank text means no thank-you.
 */
const TO = ['info@cityage.com', 'Adair@CityAge.com']
// Sender for site notes. The domain must be verified in Resend.
const FROM = process.env.CONTACT_FROM || 'CityAge <notes@cityage.com>'
const SUBJECTS = new Set(['sponsoring', 'speaking', 'The Northern Century', 'The Next West', 'the Studio', 'press', 'contributing a story or idea', 'something else'])

// Replies to the thank-you go to the inbox, not to the sending address.
const REPLY_TO = 'info@cityage.com'

/** Thanks the person who asked for an invitation. It never affects the request itself. */
async function sendThanks(resendKey: string, slug: string, email: string, rowId: string) {
  try {
    const page = await fetchEventPage(slug)
    if (!page?.thanks_text) return
    // Resend honours this key for a day, so repeat requests from one address get one thank-you.
    const once = createHash('sha256').update(`${slug}:${email.toLowerCase()}`).digest('hex')
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendKey}`, 'Idempotency-Key': `thanks-${once}` },
      body: JSON.stringify({ from: FROM, to: [email.toLowerCase()], reply_to: REPLY_TO, subject: page.thanks_subject || page.name, text: page.thanks_text }),
      signal: AbortSignal.timeout(10000),
    })
    if (res.ok) console.info('[contact] thank-you accepted', { rowId })
    else console.error('[contact] thank-you failed', { rowId, status: res.status })
  } catch {
    console.error('[contact] thank-you failed', { rowId })
  }
}

const text = (v: unknown, max = 2000) => String(v ?? '').trim().slice(0, max)

export async function POST(req: Request) {
  // Reject cross-site browser submissions before any storage or email work.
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
  // Bound the actual streamed body, including requests without Content-Length.
  const reader = req.body?.getReader()
  if (!reader) return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  const decoder = new TextDecoder()
  let raw = ''
  let bytes = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > 131072) {
        await reader.cancel()
        return NextResponse.json({ error: 'Note too large' }, { status: 413 })
      }
      raw += decoder.decode(value, { stream: true })
    }
    raw += decoder.decode()
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  } finally {
    reader.releaseLock()
  }
  let body: Record<string, unknown>
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: 'Bad request' }, { status: 400 })
    }
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }

  // Honeypot: real people never fill the hidden "website" field. Bots do. Accept and save nothing.
  if (text(body.website)) return NextResponse.json({ success: true })

  const name = text(body.name, 200)
  const organisation = text(body.organisation, 200)
  const title = text(body.title, 200)
  const city = text(body.city, 200)
  const email = text(body.email, 320)
  const subject = text(body.subject, 100)
  const message = text(body.message, 20000)
  const source = text(body.source, 100) || 'contact'
  if (!name || !email || !subject || !message || !SUBJECTS.has(subject) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Keep optional city with the note using the existing storage schema.
  const storedMessage = city ? `City: ${city}\n\n${message}` : message
  const supabase = supabaseEnv()
  if (!supabase) {
    console.error('[contact] no Supabase environment; note not stored')
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }

  // 1. The row, before anything else. The id is minted here: the public key can insert but not read back.
  const rowId = crypto.randomUUID()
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
      body: JSON.stringify({ id: rowId, name, title: title || null, organisation: organisation || null, email, enquiry: subject, message: storedMessage, source, email_sent: false }),
    })
    if (!res.ok) throw new Error('Insert rejected')
  } catch {
    console.error('[contact] storage failed', { rowId })
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }

  // 2. The notification. Resend when RESEND_API_KEY is set (the default); Google SMTP otherwise.
  let emailSent = false
  let emailError: string | null = null
  let receipt: string | null = null
  const rowLink = `https://supabase.com/dashboard/project/${new URL(supabase.url).hostname.split('.')[0]}/editor?table=contact_submissions`
  // An event page's form asks for an invitation; every other form sends a note.
  const isInvitation = source.startsWith('northern-century/')
  const who = `${name}${title ? `, ${title}` : ''}${organisation ? `, ${organisation}` : ''}`
  const mail = {
    subject: isInvitation ? `Invitation request: ${who} — ${subject}` : `Note from ${who} — ${subject}`,
    text: [
      who,
      `${email}`,
      `About: ${subject}`,
      `From the page: /${source}`,
      '',
      storedMessage,
      '',
      `Row ${rowId}: ${rowLink}`,
    ].join('\n'),
  }
  const resendKey = process.env.RESEND_API_KEY
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  if (resendKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${resendKey}` },
        body: JSON.stringify({ from: FROM, to: TO, reply_to: email, subject: mail.subject, text: mail.text }),
        signal: AbortSignal.timeout(15000),
      })
      if (!res.ok) {
        emailError = 'Resend HTTP ' + res.status
      } else {
        const result = await res.json()
        if (typeof result?.id === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(result.id)) {
          receipt = result.id
          emailSent = true
        } else {
          emailError = 'No Resend receipt'
        }
      }
    } catch {
      emailError = 'Resend acceptance unknown'
    }
  } else if (user && pass) {
    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass },
        connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
      })
      const result = await transporter.sendMail({ from: user, to: TO, replyTo: email, subject: mail.subject, text: mail.text })
      emailSent = result.accepted.length === TO.length && result.rejected.length === 0
      if (!emailSent) emailError = 'SMTP recipients not all accepted'
    } catch {
      emailError = 'SMTP acceptance unknown'
    }
  } else {
    emailError = 'Mail service not configured'
  }

  // Provider acceptance is not proof of inbox delivery. Keep only correlation
  // IDs and bounded status labels here, never message bodies or addresses.
  const notification = emailSent ? 'accepted' : 'follow_up'
  const event = { rowId, notification, receipt, emailError }
  if (emailSent) console.info('[contact] notification accepted', event)
  else console.error('[contact] follow-up needed', event)

  // 3. The thank-you, only once the request has reached us.
  if (isInvitation && emailSent && resendKey) await sendThanks(resendKey, source, email, rowId)

  // 4. Record the outcome on the row. Needs the service key: the public key can insert but not update.
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (service) {
    try {
      const res = await fetch(`${supabase.url}/rest/v1/contact_submissions?id=eq.${rowId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', apikey: service, Authorization: `Bearer ${service}`, Prefer: 'return=minimal' },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({ email_sent: emailSent, email_error: emailError }),
      })
      if (!res.ok) console.error('[contact] tracking update failed', { rowId, status: res.status })
    } catch {
      console.error('[contact] tracking update failed', { rowId })
    }
  }

  return NextResponse.json({ success: true, notification }, { status: emailSent ? 200 : 202 })
}

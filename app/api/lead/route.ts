import { NextResponse } from 'next/server'

// Minimal lead-capture endpoint. Extend this to forward to your CRM / email
// service (HubSpot, Salesforce, Resend, Slack webhook, a DB, etc.).
export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { type, name, email, company } = data ?? {}

    // Newsletter signups only need a valid email.
    if (type === 'newsletter') {
      if (!email) return NextResponse.json({ ok: false, error: 'Email required' }, { status: 400 })
    } else if (!name || !email || !company) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 })
    }

    // TODO: forward `data` to your destination of choice. For now we just log it.
    console.log('[lead]', JSON.stringify({ ...data, at: new Date().toISOString() }))

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid payload' }, { status: 400 })
  }
}

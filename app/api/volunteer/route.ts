import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, place, mobile } = await req.json()

    if (!name || !place || !mobile) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 })
    }

    // Send email via Resend (or fallback to mailto simulation)
    // We use the fetch-based Resend API — set RESEND_API_KEY in .env.local
    const apiKey = process.env.RESEND_API_KEY

    if (!apiKey) {
      // No email provider configured — log and return success for now
      console.log('Volunteer submission (no email provider):', { name, place, mobile })
      return NextResponse.json({ success: true })
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'EMA Website <onboarding@resend.dev>',
        to: ['club.manjeriglobal@gmail.com'],
        subject: `New EMA Volunteer – ${name}`,
        text: `New volunteer interest received from the EMA Manjeri Global website.

──────────────────────────────
  Name   : ${name}
  Place  : ${place}
  Mobile : ${mobile}
──────────────────────────────

The volunteer has agreed to EMA's terms and clicked "Yes, I'm Interested".

Please follow up with them at your earliest convenience.

EMA Manjeri Global Website`,
      }),
    })

    if (!res.ok) {
      const err = await res.text()
      console.error('Resend error:', err)
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Volunteer API error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}

import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { rateLimit } from '@/lib/rate-limit'

const VALID_BUSINESS_TYPES = ['restaurant', 'delivery_company', 'partner', 'driver', 'other'] as const
const VALID_LOCALES = ['en', 'he', 'ru'] as const
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function truncate(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string' || !value.trim()) return null
  return value.trim().slice(0, maxLength)
}

export async function POST(request: NextRequest) {
  // Rate limit: 5 submissions per minute per IP
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const { success: allowed } = rateLimit(ip, { maxRequests: 5, windowMs: 60_000 })

  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    )
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body' },
      { status: 400 }
    )
  }

  const name = truncate(body.name, 200)
  const email = truncate(body.email, 320)

  if (!name || !email) {
    return NextResponse.json(
      { error: 'Name and email are required' },
      { status: 400 }
    )
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: 'Invalid email format' },
      { status: 400 }
    )
  }

  // Honeypot check: if _hp field is filled, it's a bot
  if (body._hp) {
    // Silently accept to not tip off bots
    return NextResponse.json({ success: true })
  }

  const phone = truncate(body.phone, 30)
  const company = truncate(body.company, 200)
  const message = truncate(body.message, 5000)
  const source_page = truncate(body.source_page, 500)

  const business_type = typeof body.business_type === 'string' && VALID_BUSINESS_TYPES.includes(body.business_type as typeof VALID_BUSINESS_TYPES[number])
    ? body.business_type
    : null

  const locale = typeof body.locale === 'string' && VALID_LOCALES.includes(body.locale as typeof VALID_LOCALES[number])
    ? body.locale
    : 'en'

  try {
    const { error } = await supabase.from('contact_submissions').insert({
      name,
      email,
      phone,
      company,
      business_type,
      message,
      locale,
      source_page,
    })

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json(
        { error: 'Failed to submit form' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    console.error('Unexpected error in contact route')
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

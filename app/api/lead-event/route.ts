import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { rateLimit } from '@/lib/rate-limit'

const VALID_EVENT_TYPES = [
  'page_view',
  'cta_click',
  'form_start',
  'form_submit',
  'provider_search',
  'comparison_view',
] as const

const VALID_LOCALES = ['en', 'he', 'ru'] as const
const MAX_METADATA_SIZE = 10_240 // 10KB

function truncate(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string' || !value.trim()) return null
  return value.trim().slice(0, maxLength)
}

export async function POST(request: NextRequest) {
  // Rate limit: 30 events per minute per IP (higher than contact since analytics fires more often)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const { success: allowed } = rateLimit(ip, { maxRequests: 30, windowMs: 60_000 })

  if (!allowed) {
    return NextResponse.json(
      { error: 'Too many requests' },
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

  const event_type = typeof body.event_type === 'string' ? body.event_type.trim() : null

  if (!event_type || !VALID_EVENT_TYPES.includes(event_type as typeof VALID_EVENT_TYPES[number])) {
    return NextResponse.json(
      { error: 'Invalid or missing event_type' },
      { status: 400 }
    )
  }

  // Validate and cap metadata size
  let metadata: Record<string, unknown> = {}
  if (body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata)) {
    const metadataStr = JSON.stringify(body.metadata)
    if (metadataStr.length <= MAX_METADATA_SIZE) {
      metadata = body.metadata as Record<string, unknown>
    }
  }

  const page = truncate(body.page, 500)
  const session_id = truncate(body.session_id, 100)

  const locale = typeof body.locale === 'string' && VALID_LOCALES.includes(body.locale as typeof VALID_LOCALES[number])
    ? body.locale
    : 'en'

  try {
    const { error } = await supabase.from('lead_events').insert({
      event_type,
      page,
      locale,
      metadata,
      session_id,
    })

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json(
        { error: 'Failed to track event' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    console.error('Unexpected error in lead-event route')
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

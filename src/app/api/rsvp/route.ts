import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendRSVPNotification } from '@/lib/email'

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { token, status, confirmed_count, attendee_names, contact_number, dietary_requirements, message_to_couple } = body

  if (!token || !status) {
    return NextResponse.json({ error: 'Token and status are required' }, { status: 400 })
  }

  if (!['accepted', 'declined'].includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
  }

  const db = supabaseAdmin()

  // Fetch guest
  const { data: guest, error: guestError } = await db
    .from('guests')
    .select('*')
    .eq('token', token)
    .single()

  if (guestError || !guest) {
    return NextResponse.json({ error: 'Invalid invitation token' }, { status: 404 })
  }

  if (!guest.is_active) {
    return NextResponse.json({ error: 'This invitation is no longer active' }, { status: 403 })
  }

  // Validate guest count
  const count = status === 'declined' ? 0 : Number(confirmed_count) || 1
  if (status === 'accepted' && count > guest.max_guests) {
    return NextResponse.json(
      { error: `Maximum ${guest.max_guests} guest${guest.max_guests > 1 ? 's' : ''} permitted` },
      { status: 400 }
    )
  }

  // Check existing RSVP
  const { data: existing } = await db
    .from('rsvp_responses')
    .select('id')
    .eq('guest_id', guest.id)
    .single()

  const rsvpData = {
    guest_id: guest.id,
    status,
    confirmed_count: count,
    attendee_names: attendee_names || [],
    contact_number: contact_number || null,
    dietary_requirements: dietary_requirements || null,
    message_to_couple: message_to_couple || null,
    updated_at: new Date().toISOString(),
  }

  let rsvp
  if (existing) {
    const { data, error } = await db
      .from('rsvp_responses')
      .update(rsvpData)
      .eq('id', existing.id)
      .select()
      .single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    rsvp = data
  } else {
    const { data, error } = await db
      .from('rsvp_responses')
      .insert({ ...rsvpData, submitted_at: new Date().toISOString() })
      .select()
      .single()
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    rsvp = data
  }

  // Send notification (non-blocking)
  sendRSVPNotification(guest, rsvp).catch(console.error)

  return NextResponse.json({ success: true, rsvp })
}

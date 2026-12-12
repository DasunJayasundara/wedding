import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = supabaseAdmin()

  const [{ data: guests }, { data: rsvps }] = await Promise.all([
    db.from('guests').select('id, max_guests, is_active'),
    db.from('rsvp_responses').select('status, confirmed_count'),
  ])

  const total_invitations = guests?.length || 0
  const total_invited_guests = guests?.reduce((sum, g) => sum + g.max_guests, 0) || 0
  const accepted = rsvps?.filter((r) => r.status === 'accepted') || []
  const declined = rsvps?.filter((r) => r.status === 'declined') || []
  const total_accepted_invitations = accepted.length
  const total_declined_invitations = declined.length
  const total_pending_invitations = total_invitations - accepted.length - declined.length
  const total_confirmed_attendees = accepted.reduce((sum, r) => sum + (r.confirmed_count || 0), 0)
  const response_percentage =
    total_invitations > 0
      ? Math.round(((accepted.length + declined.length) / total_invitations) * 100)
      : 0

  return NextResponse.json({
    total_invitations,
    total_invited_guests,
    total_accepted_invitations,
    total_declined_invitations,
    total_pending_invitations,
    total_confirmed_attendees,
    response_percentage,
  })
}

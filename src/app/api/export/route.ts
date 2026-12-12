import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getAdminSession } from '@/lib/auth'

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = supabaseAdmin()
  const { data: guests, error } = await db
    .from('guests')
    .select('*, rsvp_responses(*)')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  const rows = guests.map((g) => {
    const rsvp = Array.isArray(g.rsvp_responses) ? g.rsvp_responses[0] : null
    return {
      Name: g.name,
      'Max Guests': g.max_guests,
      'RSVP Status': rsvp?.status || 'pending',
      'Confirmed Count': rsvp?.confirmed_count || 0,
      'Attendee Names': rsvp?.attendee_names?.join('; ') || '',
      'Contact Number': rsvp?.contact_number || '',
      'Dietary Requirements': rsvp?.dietary_requirements || '',
      'Message to Couple': rsvp?.message_to_couple || '',
      'Invitation Sent': g.invitation_sent ? 'Yes' : 'No',
      'Invitation Sent At': g.invitation_sent_at || '',
      'RSVP Submitted At': rsvp?.submitted_at || '',
      'Invitation URL': `${baseUrl}/invite/${g.token}`,
      'Active': g.is_active ? 'Yes' : 'No',
    }
  })

  const headers = Object.keys(rows[0] || {})
  const csvLines = [
    headers.join(','),
    ...rows.map((row) =>
      headers.map((h) => `"${String(row[h as keyof typeof row] ?? '').replace(/"/g, '""')}"`).join(',')
    ),
  ]

  return new NextResponse(csvLines.join('\n'), {
    headers: {
      'Content-Type': 'text/csv',
      'Content-Disposition': 'attachment; filename="wedding-rsvp-export.csv"',
    },
  })
}

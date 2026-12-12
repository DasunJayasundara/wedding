import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get('token')
  if (!token) return NextResponse.json({ error: 'Token required' }, { status: 400 })

  const db = supabaseAdmin()

  const { data: guest, error } = await db
    .from('guests')
    .select('*')
    .eq('token', token)
    .single()

  if (error || !guest) {
    return NextResponse.json({ error: 'Invitation not found' }, { status: 404 })
  }

  const { data: rsvp } = await db
    .from('rsvp_responses')
    .select('*')
    .eq('guest_id', guest.id)
    .single()

  return NextResponse.json({ guest, rsvp: rsvp || null })
}

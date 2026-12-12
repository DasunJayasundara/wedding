import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getAdminSession } from '@/lib/auth'
import { generateToken } from '@/lib/tokens'

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const body = await request.json()
  const { name, max_guests, custom_message, phone, is_active, regenerate_token } = body

  const db = supabaseAdmin()
  const updates: Record<string, unknown> = { name, max_guests, custom_message, phone, is_active, updated_at: new Date().toISOString() }

  if (regenerate_token) {
    updates.token = generateToken()
    updates.invitation_sent = false
    updates.invitation_sent_at = null
  }

  const { data, error } = await db
    .from('guests')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ guest: data })
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const db = supabaseAdmin()

  await db.from('rsvp_responses').delete().eq('guest_id', id)
  const { error } = await db.from('guests').delete().eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ success: true })
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const body = await request.json()
  const db = supabaseAdmin()

  // Mark invitation as sent
  if (body.mark_sent) {
    const { data, error } = await db
      .from('guests')
      .update({ invitation_sent: true, invitation_sent_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })
    return NextResponse.json({ guest: data })
  }

  return NextResponse.json({ error: 'Unknown patch operation' }, { status: 400 })
}

import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getAdminSession } from '@/lib/auth'
import { generateToken } from '@/lib/tokens'

export async function GET(request: NextRequest) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = supabaseAdmin()
  const search = request.nextUrl.searchParams.get('search') || ''

  let query = db
    .from('guests')
    .select(`*, rsvp_responses(*)`)
    .order('created_at', { ascending: false })

  if (search) {
    query = query.ilike('name', `%${search}%`)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const guests = data.map((g: Record<string, unknown>) => ({
    ...g,
    rsvp: Array.isArray(g.rsvp_responses) ? (g.rsvp_responses[0] || null) : null,
    rsvp_responses: undefined,
  }))

  return NextResponse.json({ guests })
}

export async function POST(request: NextRequest) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { name, max_guests, custom_message, phone } = body

  if (!name || !max_guests) {
    return NextResponse.json({ error: 'Name and max_guests are required' }, { status: 400 })
  }

  const db = supabaseAdmin()
  const token = generateToken()

  const { data, error } = await db
    .from('guests')
    .insert({ name, max_guests, custom_message, phone, token })
    .select()
    .single()

  if (error) {
    console.error('POST /api/guests error:', JSON.stringify(error))
    return NextResponse.json({ error: error.message, details: error }, { status: 500 })
  }

  return NextResponse.json({ guest: data }, { status: 201 })
}

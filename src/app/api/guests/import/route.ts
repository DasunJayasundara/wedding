import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { getAdminSession } from '@/lib/auth'
import { generateToken } from '@/lib/tokens'

export async function POST(request: NextRequest) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const { guests } = body

  if (!Array.isArray(guests) || guests.length === 0) {
    return NextResponse.json({ error: 'No guests provided' }, { status: 400 })
  }

  const db = supabaseAdmin()
  const rows = guests.map((g: { name: string; max_guests?: number; phone?: string; custom_message?: string }) => ({
    name: g.name,
    max_guests: Number(g.max_guests) || 1,
    phone: g.phone || null,
    custom_message: g.custom_message || null,
    token: generateToken(),
  }))

  const { data, error } = await db.from('guests').insert(rows).select()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ imported: data.length, guests: data })
}

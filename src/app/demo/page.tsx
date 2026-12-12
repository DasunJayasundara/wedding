'use client'

import { useState } from 'react'
import EnvelopeAnimation from '@/components/invitation/EnvelopeAnimation'
import InvitationCard from '@/components/invitation/InvitationCard'
import { Guest } from '@/types'

const demoGuest: Guest = {
  id: 'demo',
  name: 'Mr. & Mrs. Perera',
  token: 'demo',
  max_guests: 2,
  custom_message: 'Your friendship has meant the world to us, and we would be truly honoured to have you witness the beginning of our forever.',
  phone: null,
  is_active: true,
  invitation_sent: false,
  invitation_sent_at: null,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

export default function DemoPage() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  return (
    <>
      <EnvelopeAnimation guestName={demoGuest.name} onOpen={() => setEnvelopeOpened(true)} />
      {envelopeOpened && <InvitationCard guest={demoGuest} existingRsvp={null} />}
    </>
  )
}

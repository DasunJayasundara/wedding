'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import EnvelopeAnimation from '@/components/invitation/EnvelopeAnimation'
import InvitationCard from '@/components/invitation/InvitationCard'
import { Guest, RSVPResponse } from '@/types'

export default function InvitePage() {
  const params = useParams()
  const token = params.token as string

  const [guest, setGuest] = useState<Guest | null>(null)
  const [rsvp, setRsvp] = useState<RSVPResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  useEffect(() => {
    const fetchGuest = async () => {
      try {
        const res = await fetch(`/api/guests/by-token?token=${token}`)
        if (!res.ok) {
          const data = await res.json()
          setError(data.error || 'Invitation not found')
          return
        }
        const data = await res.json()
        setGuest(data.guest)
        setRsvp(data.rsvp)
      } catch {
        setError('Unable to load your invitation. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    fetchGuest()
  }, [token])

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #2c1810, #5c0f0f)' }}
      >
        <div className="text-center">
          <div className="text-5xl mb-4 animate-float">🪷</div>
          <p className="font-cormorant text-[#c9a84c] text-xl tracking-wide">
            Loading your invitation...
          </p>
        </div>
      </div>
    )
  }

  if (error || !guest) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: 'linear-gradient(135deg, #2c1810, #5c0f0f)' }}
      >
        <div className="text-center max-w-md">
          <div className="text-5xl mb-6">💌</div>
          <h1 className="font-cinzel text-2xl mb-4" style={{ color: '#c9a84c' }}>
            Invitation Not Found
          </h1>
          <p className="font-cormorant text-lg" style={{ color: '#f5ead8' }}>
            {error || 'This invitation link is invalid or has expired.'}
          </p>
          <p className="font-cormorant text-base mt-4" style={{ color: '#9b8060' }}>
            Please contact the couple if you believe this is an error.
          </p>
        </div>
      </div>
    )
  }

  if (!guest.is_active) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: 'linear-gradient(135deg, #2c1810, #5c0f0f)' }}
      >
        <div className="text-center max-w-md">
          <div className="text-5xl mb-6">🔒</div>
          <h1 className="font-cinzel text-2xl mb-4" style={{ color: '#c9a84c' }}>
            Invitation Unavailable
          </h1>
          <p className="font-cormorant text-lg" style={{ color: '#f5ead8' }}>
            This invitation is no longer active.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <EnvelopeAnimation
        guestName={guest.name}
        onOpen={() => setEnvelopeOpened(true)}
      />
      {envelopeOpened && (
        <InvitationCard guest={guest} existingRsvp={rsvp} />
      )}
    </>
  )
}

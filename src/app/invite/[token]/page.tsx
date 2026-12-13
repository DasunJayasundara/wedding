'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import EnvelopeAnimation from '@/components/invitation/EnvelopeAnimation'
import InvitationCard from '@/components/invitation/InvitationCard'
import { Guest, RSVPResponse } from '@/types'

function MuteButton({ isMuted, onToggle }: { isMuted: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-6 right-6 z-[9999] w-11 h-11 rounded-full flex items-center justify-center"
      style={{
        background: 'rgba(253,246,227,0.92)',
        border: '1px solid rgba(201,168,76,0.5)',
        backdropFilter: 'blur(6px)',
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
      }}
    >
      {isMuted ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a07820" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a07820" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
        </svg>
      )}
    </button>
  )
}

export default function InvitePage() {
  const params = useParams()
  const token = params.token as string

  const [guest, setGuest] = useState<Guest | null>(null)
  const [rsvp, setRsvp] = useState<RSVPResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)
  const [tapped, setTapped] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const audioElRef = useRef<HTMLAudioElement | null>(null)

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

  const handleAudioStart = (audio: HTMLAudioElement) => {
    audioElRef.current = audio
    setTapped(true)
  }

  const toggleMute = () => {
    const audio = audioElRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setIsMuted(prev => !prev)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f5ead8, #fdf6e3)' }}>
        <p className="font-cormorant text-[#a07820] text-xl tracking-wide">Loading your invitation...</p>
      </div>
    )
  }

  if (error || !guest) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #f5ead8, #fdf6e3)' }}>
        <div className="text-center max-w-md">
          <div className="text-5xl mb-6">💌</div>
          <h1 className="font-cinzel text-2xl mb-4" style={{ color: '#a07820' }}>Invitation Not Found</h1>
          <p className="font-cormorant text-lg" style={{ color: '#7a6030' }}>{error || 'This invitation link is invalid or has expired.'}</p>
          <p className="font-cormorant text-base mt-4" style={{ color: '#9b8060' }}>Please contact the couple if you believe this is an error.</p>
        </div>
      </div>
    )
  }

  if (!guest.is_active) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #f5ead8, #fdf6e3)' }}>
        <div className="text-center max-w-md">
          <div className="text-5xl mb-6">🔒</div>
          <h1 className="font-cinzel text-2xl mb-4" style={{ color: '#a07820' }}>Invitation Unavailable</h1>
          <p className="font-cormorant text-lg" style={{ color: '#7a6030' }}>This invitation is no longer active.</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <EnvelopeAnimation
        guestName={guest.name}
        onOpen={() => setEnvelopeOpened(true)}
        onAudioStart={handleAudioStart}
      />
      {envelopeOpened && <InvitationCard guest={guest} existingRsvp={rsvp} />}
    </>
  )
}

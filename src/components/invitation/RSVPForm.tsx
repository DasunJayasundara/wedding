'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Guest, RSVPResponse } from '@/types'
import toast from 'react-hot-toast'

interface RSVPFormProps {
  guest: Guest
  existingRsvp: RSVPResponse | null
}

export default function RSVPForm({ guest, existingRsvp }: RSVPFormProps) {
  const [status, setStatus] = useState<'accepted' | 'declined' | ''>(existingRsvp?.status === 'pending' ? '' : (existingRsvp?.status || ''))
  const [confirmedCount, setConfirmedCount] = useState(existingRsvp?.confirmed_count || 1)
  const [message, setMessage] = useState(existingRsvp?.message_to_couple || '')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const isUpdate = !!existingRsvp

  const handleCountChange = (count: number) => setConfirmedCount(count)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!status) { toast.error('Please select your attendance status'); return }
    setSubmitting(true)

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: guest.token,
          status,
          confirmed_count: status === 'declined' ? 0 : confirmedCount,
          message_to_couple: message || null,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed')

      setSubmitted(true)
      toast.success(status === 'accepted' ? 'Your RSVP has been confirmed!' : 'Thank you for letting us know.')
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const addToGoogleCalendar = () => {
    const url = new URL('https://calendar.google.com/calendar/render')
    url.searchParams.set('action', 'TEMPLATE')
    url.searchParams.set('text', 'Nethmi & Dasun Wedding')
    url.searchParams.set('dates', '20270115T041500Z/20270115T120000Z')
    url.searchParams.set('details', 'Poruwa Ceremony at 9:45 AM\nThe Grand Walawwa, Sapphire Hall, Kegalle, Sri Lanka')
    url.searchParams.set('location', 'The Grand Walawwa, Kegalle, Sri Lanka')
    window.open(url.toString(), '_blank')
  }

  const shareOnWhatsApp = () => {
    const text = `You're invited to Nethmi & Dasun's Wedding! 🪷\n📅 Friday, 15 January 2027\n⏰ Poruwa Ceremony at 9:45 AM\n📍 The Grand Walawwa, Sapphire Hall, Kegalle, Sri Lanka`
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12 px-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="text-6xl mb-6"
        >
          {status === 'accepted' ? '💍' : '🙏'}
        </motion.div>
        <h3 className="font-great-vibes text-4xl mb-4" style={{ color: '#a07820' }}>
          {status === 'accepted' ? 'We are delighted!' : 'Thank you'}
        </h3>
        <p className="font-cormorant text-lg mb-2" style={{ color: '#9b8060' }}>
          {status === 'accepted'
            ? `We look forward to celebrating with you${confirmedCount > 1 ? ` and your ${confirmedCount - 1} guest${confirmedCount > 2 ? 's' : ''}` : ''}.`
            : 'We understand and will miss your presence on our special day.'}
        </p>
        <p className="font-cormorant text-base italic" style={{ color: '#9b8060' }}>
          With love, Nethmi & Dasun 💕
        </p>

        {status === 'accepted' && (
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
            <button
              onClick={addToGoogleCalendar}
              className="px-6 py-3 rounded font-cormorant text-base tracking-wide transition-all"
              style={{ background: 'linear-gradient(135deg, #c9a84c, #a07830)', color: 'white', border: 'none' }}
            >
              📅 Add to Google Calendar
            </button>
            <button
              onClick={() => {
                const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:20270115T041500Z\nDTEND:20270115T120000Z\nSUMMARY:Nethmi & Dasun Wedding\nLOCATION:The Grand Walawwa, Kegalle, Sri Lanka\nDESCRIPTION:Poruwa Ceremony at 9:45 AM\nEND:VEVENT\nEND:VCALENDAR`
                const blob = new Blob([icsContent], { type: 'text/calendar' })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = 'nethmi-dasun-wedding.ics'
                a.click()
              }}
              className="px-6 py-3 rounded font-cormorant text-base tracking-wide transition-all"
              style={{ background: 'transparent', color: '#a07820', border: '1px solid #c9a84c' }}
            >
              📥 Download Calendar File
            </button>
            <button
              onClick={shareOnWhatsApp}
              className="px-6 py-3 rounded font-cormorant text-base tracking-wide transition-all"
              style={{ background: 'linear-gradient(135deg, #25d366, #128c7e)', color: 'white', border: 'none' }}
            >
              💬 Share on WhatsApp
            </button>
          </div>
        )}

        {isUpdate && (
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 font-cormorant text-sm underline"
            style={{ color: '#9b8060' }}
          >
            Update my RSVP
          </button>
        )}
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {isUpdate && (
        <div className="text-center p-3 rounded" style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)' }}>
          <p className="font-cormorant text-sm" style={{ color: '#9b8060' }}>
            You have already submitted an RSVP. You may update it below.
          </p>
        </div>
      )}

      {/* Attendance */}
      <div>
        <label className="block font-cormorant text-sm tracking-widest uppercase mb-3" style={{ color: '#9b8060' }}>
          Will you attend? *
        </label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'accepted', label: 'Joyfully Accept', emoji: '💍' },
            { value: 'declined', label: 'Regretfully Decline', emoji: '🙏' },
          ].map(({ value, label, emoji }) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatus(value as 'accepted' | 'declined')}
              className="p-4 rounded text-center transition-all font-cormorant text-base"
              style={{
                border: status === value ? '2px solid #c9a84c' : '1px solid rgba(201,168,76,0.4)',
                background: status === value
                  ? 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(201,168,76,0.08))'
                  : 'rgba(253,248,240,0.8)',
                color: status === value ? '#a07820' : '#9b8060',
              }}
            >
              <div className="text-2xl mb-1">{emoji}</div>
              {label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {status === 'accepted' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-5 overflow-hidden"
          >
            {/* Number of guests */}
            <div>
              <label className="block font-cormorant text-sm tracking-widest uppercase mb-2" style={{ color: '#9b8060' }}>
                Number of Guests (max {guest.max_guests})
              </label>
              <div className="flex gap-2 flex-wrap">
                {Array.from({ length: guest.max_guests }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => handleCountChange(n)}
                    className="w-10 h-10 rounded font-cinzel font-medium transition-all"
                    style={{
                      border: confirmedCount === n ? '2px solid #c9a84c' : '1px solid rgba(201,168,76,0.4)',
                      background: confirmedCount === n ? '#a07820' : 'transparent',
                      color: confirmedCount === n ? '#fdf6e3' : '#9b8060',
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Message */}
      <div>
        <label className="block font-cormorant text-sm tracking-widest uppercase mb-2" style={{ color: '#9b8060' }}>
          Message to the Couple (Optional)
        </label>
        <textarea
          className="invitation-input resize-none"
          rows={3}
          placeholder="Share your wishes..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={submitting || !status}
        className="w-full py-4 rounded font-cinzel tracking-widest text-sm uppercase transition-all disabled:opacity-50"
        style={{
          background: submitting || !status
            ? '#9b8060'
            : 'linear-gradient(135deg, #a07820, #c9a84c)',
          color: 'white',
          border: 'none',
          letterSpacing: '0.15em',
        }}
      >
        {submitting ? 'Submitting...' : isUpdate ? 'Update RSVP' : 'Confirm RSVP'}
      </button>
    </form>
  )
}

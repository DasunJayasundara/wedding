'use client'

import { motion } from 'framer-motion'
import { Guest, RSVPResponse } from '@/types'
import CountdownTimer from './CountdownTimer'
import RSVPForm from './RSVPForm'
import VenueSection from './VenueSection'

const PETALS = [
  { left: 5,  duration: 6.0, delay: 0.0, color: '#e8a0b0' },
  { left: 14, duration: 7.5, delay: 1.0, color: '#ffffff' },
  { left: 23, duration: 5.5, delay: 0.4, color: '#f0b8c8' },
  { left: 32, duration: 8.0, delay: 2.2, color: '#e8a0b0' },
  { left: 41, duration: 6.2, delay: 0.7, color: '#ffffff' },
  { left: 50, duration: 7.0, delay: 3.1, color: '#f0b8c8' },
  { left: 59, duration: 5.8, delay: 1.5, color: '#e8a0b0' },
  { left: 68, duration: 6.8, delay: 0.2, color: '#ffffff' },
  { left: 77, duration: 5.2, delay: 2.6, color: '#f0b8c8' },
  { left: 86, duration: 7.3, delay: 1.1, color: '#e8a0b0' },
  { left: 93, duration: 5.9, delay: 3.8, color: '#ffffff' },
  { left: 2,  duration: 6.5, delay: 2.9, color: '#f0b8c8' },
]

function LotusPetal({ color }: { color: string }) {
  return (
    <svg width="18" height="24" viewBox="0 0 18 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M9 23 C9 23 1 16 1 9 C1 4.5 4.5 1 9 1 C13.5 1 17 4.5 17 9 C17 16 9 23 9 23Z"
        fill={color}
        fillOpacity="0.75"
        stroke={color}
        strokeOpacity="0.4"
        strokeWidth="0.5"
      />
      <path
        d="M9 23 C9 23 5 15 6 9 C7 5 9 3 9 3 C9 3 11 5 12 9 C13 15 9 23 9 23Z"
        fill="white"
        fillOpacity="0.25"
      />
    </svg>
  )
}

interface InvitationCardProps {
  guest: Guest
  existingRsvp: RSVPResponse | null
}

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 },
}

const Divider = () => (
  <div className="flex items-center justify-center py-6 px-8">
    <div className="flex-1 h-px" style={{ background: 'rgba(201,168,76,0.3)' }} />
  </div>
)

export default function InvitationCard({ guest, existingRsvp }: InvitationCardProps) {
  return (
    <div className="min-h-screen lotus-bg">
      {/* Falling petals overlay */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        {PETALS.map((p, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${p.left}%`, top: '-30px' }}
            animate={{ y: ['0vh', '110vh'], rotate: [0, 180], x: [0, 15, -10, 5, 0], opacity: [0.85, 0.6, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
          >
            <LotusPetal color={p.color} />
          </motion.div>
        ))}
      </div>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
          {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
            <div key={i} className={`absolute ${pos}`} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-center max-w-lg mx-auto z-10"
        >
          {/* Family names */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: '#7a6030' }}>
              Mr.(Late) and Mrs. Tennakoon
            </p>
            <p className="font-cormorant text-sm tracking-widest uppercase mb-1" style={{ color: '#9b8060' }}>
              Together With
            </p>
            <p className="font-cinzel text-xs tracking-widest uppercase mb-6" style={{ color: '#7a6030' }}>
              Mr.(Late) and Mrs. Jayasundara
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.6 }} className="mb-4" />

          {/* Invite line */}
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.7 }}
            className="font-cormorant text-base italic mb-6"
            style={{ color: '#9b8060' }}
          >
            We joyfully invite you to celebrate the marriage of their beloved children
          </motion.p>

          {/* Couple names */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 1 }}
            className="font-great-vibes leading-none"
            style={{ fontSize: 'clamp(4.5rem, 18vw, 8rem)', color: '#a07820', textShadow: '0 2px 24px rgba(160,120,32,0.18)' }}
          >
            Nethmi
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.6 }} className="my-0">
            <span className="font-great-vibes" style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)', color: '#c9a84c' }}>&amp;</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 1 }}
            className="font-great-vibes leading-none mb-8"
            style={{ fontSize: 'clamp(4.5rem, 18vw, 8rem)', color: '#a07820', textShadow: '0 2px 24px rgba(160,120,32,0.18)' }}
          >
            Dasun
          </motion.h1>

          {/* Date & Ceremony card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="mb-8 w-full">
            <div className="flex items-stretch justify-center gap-0 mx-auto" style={{ maxWidth: '360px' }}>
              {/* Date block */}
              <div
                className="flex-1 flex flex-col items-center justify-center py-4 px-4"
                style={{ background: 'rgba(201,168,76,0.06)', borderRadius: '8px 0 0 8px', border: '1px solid rgba(201,168,76,0.25)', borderRight: 'none' }}
              >
                <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: '#9b8060' }}>Friday</p>
                <p className="font-cinzel font-semibold" style={{ fontSize: 'clamp(2rem, 8vw, 2.8rem)', color: '#a07820', lineHeight: 1 }}>15</p>
                <p className="font-cinzel text-xs tracking-widest uppercase mt-1" style={{ color: '#9b8060' }}>January 2027</p>
              </div>

              {/* Divider */}
              <div style={{ width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.4), transparent)' }} />

              {/* Ceremony block */}
              <div
                className="flex-1 flex flex-col items-center justify-center py-4 px-4"
                style={{ background: 'rgba(253,248,240,0.6)', borderRadius: '0 8px 8px 0', border: '1px solid rgba(201,168,76,0.25)', borderLeft: 'none' }}
              >
                <p className="font-cinzel text-xs tracking-widest uppercase mb-2" style={{ color: '#9b8060' }}>Poruwa Ceremony</p>
                <p className="font-cinzel font-medium" style={{ fontSize: 'clamp(1.1rem, 4vw, 1.5rem)', color: '#a07820' }}>9:45 AM</p>
                <p className="font-cormorant text-sm mt-2" style={{ color: '#b0967a' }}>Gates open · 9:30 AM</p>
              </div>
            </div>
          </motion.div>

          {/* Venue */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="mb-8">
            <p className="font-cinzel tracking-widest font-semibold" style={{ fontSize: 'clamp(1rem, 4vw, 1.3rem)', color: '#a07820' }}>The Grand Walawwa</p>
            <p className="font-cinzel text-xs tracking-widest uppercase mt-1" style={{ color: '#9b8060' }}>Sapphire Hall · Kegalle, Sri Lanka</p>
          </motion.div>

          {/* RSVP Button */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.7 }} className="mb-6">
            <button
              onClick={() => document.getElementById('rsvp-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-cinzel text-xs tracking-widest uppercase px-8 py-3 rounded-full"
              style={{
                background: 'linear-gradient(135deg, #a07820, #c9a84c)',
                color: '#fdf6e3',
                border: '1px solid rgba(201,168,76,0.5)',
                letterSpacing: '0.15em',
              }}
            >
              Kindly RSVP
            </button>
          </motion.div>

          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-2xl opacity-40" style={{ color: '#c9a84c' }}>↓</motion.div>
        </motion.div>
      </section>

      {/* ── Personal Greeting ── */}
      <motion.section {...fadeUp} className="py-10 px-6 max-w-xl mx-auto text-center">
        <div
          className="p-8 rounded-lg"
          style={{
            background: 'linear-gradient(145deg, rgba(253,248,240,0.9), rgba(245,234,216,0.9))',
            border: '1px solid rgba(201,168,76,0.4)',
            boxShadow: '0 4px 24px rgba(201,168,76,0.1)',
          }}
        >
          <p className="font-cormorant text-xl mb-4" style={{ color: '#7a6030' }}>
            Dear <strong style={{ color: '#a07820' }}>{guest.name}</strong>,
          </p>
          <p className="font-cormorant text-lg leading-relaxed" style={{ color: '#9b8060' }}>
            With hearts full of joy, we invite you to share in the celebration of our wedding. Your presence and blessings on this special day would mean the world to us.
          </p>
          <div className="my-5">
            <div className="h-px" style={{ background: 'rgba(201,168,76,0.3)' }} />
          </div>
          <p className="font-cormorant text-base italic" style={{ color: '#9b8060' }}>With love and blessings,</p>
          <p className="font-great-vibes text-3xl mt-1" style={{ color: '#a07820' }}>Nethmi & Dasun</p>
        </div>
      </motion.section>

      <Divider />

      {/* ── Countdown ── */}
      <motion.section {...fadeUp} className="py-10 px-4 text-center">
        <p className="font-cinzel text-xs tracking-widest uppercase mb-6" style={{ color: '#c9a84c' }}>Counting Down</p>
        <CountdownTimer />
      </motion.section>

      <Divider />

      {/* ── Venue & Map ── */}
      <VenueSection />

      <Divider />

      {/* ── RSVP ── */}
      <motion.section id="rsvp-section" {...fadeUp} className="py-14 px-6 max-w-xl mx-auto">
        <div className="text-center mb-8">
          <p className="font-cinzel text-xs tracking-widest uppercase mb-3" style={{ color: '#c9a84c' }}>Kindly Reply</p>
          <h2 className="font-great-vibes text-4xl md:text-5xl mb-3" style={{ color: '#a07820' }}>RSVP</h2>
          <p className="font-cormorant text-base mt-2" style={{ color: '#9b8060' }}>
            Please confirm your attendance at your earliest convenience.
          </p>
          <p className="font-cinzel text-xs tracking-widest uppercase mt-3" style={{ color: '#c9a84c' }}>
            Kindly respond by{' '}
            <span
              className="font-cinzel text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(201,168,76,0.12)', color: '#a07820', border: '1px solid rgba(201,168,76,0.35)' }}
            >
              31 December 2026
            </span>
          </p>
          {guest.max_guests > 1 && (
            <p className="font-cormorant text-sm mt-1" style={{ color: '#9b8060' }}>
              You are invited with up to <strong style={{ color: '#a07820' }}>{guest.max_guests} guests</strong>.
            </p>
          )}
        </div>
        <div
          className="p-6 md:p-8 rounded-lg"
          style={{
            background: 'linear-gradient(145deg, rgba(253,248,240,0.95), rgba(245,234,216,0.95))',
            border: '1px solid rgba(201,168,76,0.4)',
            boxShadow: '0 8px 32px rgba(201,168,76,0.1)',
          }}
        >
          <RSVPForm guest={guest} existingRsvp={existingRsvp} />
        </div>
      </motion.section>

      {/* ── Footer ── */}
      <footer className="py-10 px-4 text-center" style={{ borderTop: '1px solid rgba(201,168,76,0.3)' }}>
        <p className="font-great-vibes text-3xl mb-1" style={{ color: '#a07820' }}>Nethmi & Dasun</p>
        <p className="font-cinzel text-xs tracking-widest" style={{ color: '#c9a84c' }}>15 · JANUARY · 2027</p>
        <p className="font-cormorant text-sm mt-2" style={{ color: '#9b8060' }}>
          The Grand Walawwa · Sapphire Hall · Kegalle, Sri Lanka
        </p>
        <div className="mt-4" />
      </footer>
    </div>
  )
}

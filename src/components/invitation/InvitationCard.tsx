'use client'

import { motion } from 'framer-motion'
import { Guest, RSVPResponse } from '@/types'
import CountdownTimer from './CountdownTimer'
import RSVPForm from './RSVPForm'
import VenueSection from './VenueSection'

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

const Divider = ({ icon = '✦' }: { icon?: string }) => (
  <div className="flex items-center justify-center py-6 px-8">
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
    <span className="mx-4 text-xl" style={{ color: '#c9a84c' }}>{icon}</span>
    <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
  </div>
)

export default function InvitationCard({ guest, existingRsvp }: InvitationCardProps) {
  return (
    <div className="min-h-screen lotus-bg">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a84c, transparent)' }} />
          {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-2xl opacity-20`} style={{ color: '#c9a84c' }}>✦</div>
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
            <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: '#2c1810' }}>
              Mr.(Late) and Mrs. Tennakoon
            </p>
            <p className="font-cormorant text-sm tracking-widest uppercase mb-1" style={{ color: '#9b8060' }}>
              Together With
            </p>
            <p className="font-cinzel text-xs tracking-widest uppercase mb-6" style={{ color: '#2c1810' }}>
              Mr.(Late) and Mrs. Jayasundara
            </p>
          </motion.div>

          {/* Lotus */}
          <motion.div initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.6 }} className="text-4xl mb-4">
            🪷
          </motion.div>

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
            style={{ fontSize: 'clamp(4.5rem, 18vw, 8rem)', color: '#8b1a1a', textShadow: '0 2px 24px rgba(139,26,26,0.18)' }}
          >
            Nethmi
          </motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.6 }} className="my-0">
            <span className="font-great-vibes" style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)', color: '#c9a84c' }}>&amp;</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 1 }}
            className="font-great-vibes leading-none mb-8"
            style={{ fontSize: 'clamp(4.5rem, 18vw, 8rem)', color: '#8b1a1a', textShadow: '0 2px 24px rgba(139,26,26,0.18)' }}
          >
            Dasun
          </motion.h1>

          {/* Date & Ceremony card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="mb-8 w-full">
            <div className="flex items-stretch justify-center gap-0 mx-auto" style={{ maxWidth: '360px' }}>
              {/* Date block */}
              <div
                className="flex-1 flex flex-col items-center justify-center py-6 px-4"
                style={{ background: '#8b1a1a', borderRadius: '8px 0 0 8px' }}
              >
                <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(201,168,76,0.8)' }}>Friday</p>
                <p className="font-cinzel font-bold" style={{ fontSize: 'clamp(2.8rem, 12vw, 4rem)', color: '#f5ead8', lineHeight: 1 }}>15</p>
                <p className="font-cinzel text-xs tracking-widest uppercase mt-1" style={{ color: 'rgba(245,234,216,0.7)' }}>January 2027</p>
              </div>

              {/* Divider */}
              <div style={{ width: '1px', background: 'linear-gradient(to bottom, transparent, #c9a84c, transparent)' }} />

              {/* Ceremony block */}
              <div
                className="flex-1 flex flex-col items-center justify-center py-6 px-4"
                style={{ background: '#fdf4e3', borderRadius: '0 8px 8px 0', border: '1px solid rgba(201,168,76,0.4)', borderLeft: 'none' }}
              >
                <p className="font-cinzel text-xs tracking-widest uppercase mb-2" style={{ color: '#9b8060' }}>Poruwa Ceremony</p>
                <p className="font-cinzel font-semibold" style={{ fontSize: 'clamp(1.4rem, 6vw, 2rem)', color: '#8b1a1a' }}>9:45 AM</p>
                <p className="font-cormorant text-xs mt-2" style={{ color: '#9b8060' }}>Gates open · 9:30 AM</p>
              </div>
            </div>
          </motion.div>

          {/* Venue */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.8 }} className="mb-8">
            <p className="font-cinzel tracking-widest font-semibold" style={{ fontSize: 'clamp(1rem, 4vw, 1.3rem)', color: '#8b1a1a' }}>The Grand Walawwa</p>
            <p className="font-cinzel text-xs tracking-widest uppercase mt-1" style={{ color: '#9b8060' }}>Sapphire Hall · Kegalle, Sri Lanka</p>
          </motion.div>

          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-2xl opacity-40" style={{ color: '#c9a84c' }}>↓</motion.div>
        </motion.div>
      </section>

      <Divider icon="🪷" />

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
          <p className="font-cormorant text-xl mb-4" style={{ color: '#2c1810' }}>
            Dear <strong style={{ color: '#8b1a1a' }}>{guest.name}</strong>,
          </p>
          <p className="font-cormorant text-lg leading-relaxed" style={{ color: '#6b5a3e' }}>
            With hearts full of joy, we invite you to share in the celebration of our wedding. Your presence and blessings on this special day would mean the world to us.
          </p>
          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <span style={{ color: '#c9a84c' }}>✦</span>
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </div>
          <p className="font-cormorant text-base italic" style={{ color: '#9b8060' }}>With love and blessings,</p>
          <p className="font-great-vibes text-3xl mt-1" style={{ color: '#8b1a1a' }}>Nethmi & Dasun</p>
        </div>
      </motion.section>

      <Divider />

      {/* ── Countdown ── */}
      <motion.section {...fadeUp} className="py-10 px-4 text-center">
        <p className="font-cinzel text-xs tracking-widest uppercase mb-6" style={{ color: '#c9a84c' }}>Counting Down</p>
        <CountdownTimer />
      </motion.section>

      <Divider icon="🪷" />

      {/* ── Venue & Map ── */}
      <VenueSection />

      <Divider />

      {/* ── RSVP ── */}
      <motion.section {...fadeUp} className="py-14 px-6 max-w-xl mx-auto">
        <div className="text-center mb-8">
          <p className="font-cinzel text-xs tracking-widest uppercase mb-3" style={{ color: '#c9a84c' }}>Kindly Reply</p>
          <h2 className="font-great-vibes text-4xl md:text-5xl mb-3" style={{ color: '#8b1a1a' }}>RSVP</h2>
          <p className="font-cormorant text-base mt-2" style={{ color: '#9b8060' }}>
            Please confirm your attendance at your earliest convenience.
          </p>
          <p className="font-cinzel text-xs tracking-widest uppercase mt-3" style={{ color: '#c9a84c' }}>
            Kindly respond by{' '}
            <span
              className="font-cinzel text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(139,26,26,0.1)', color: '#8b1a1a', border: '1px solid rgba(139,26,26,0.3)' }}
            >
              31 December 2026
            </span>
          </p>
          {guest.max_guests > 1 && (
            <p className="font-cormorant text-sm mt-1" style={{ color: '#9b8060' }}>
              You are invited with up to <strong style={{ color: '#8b1a1a' }}>{guest.max_guests} guests</strong>.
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
        <p className="font-great-vibes text-3xl mb-1" style={{ color: '#8b1a1a' }}>Nethmi & Dasun</p>
        <p className="font-cinzel text-xs tracking-widest" style={{ color: '#c9a84c' }}>15 · JANUARY · 2027</p>
        <p className="font-cormorant text-sm mt-2" style={{ color: '#9b8060' }}>
          The Grand Walawwa · Sapphire Hall · Kegalle, Sri Lanka
        </p>
        <div className="mt-4 text-lg" style={{ color: '#c9a84c' }}>🪷 ✦ 🪷</div>
      </footer>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface EnvelopeProps {
  guestName: string
  onOpen: () => void
}

const PETALS = [
  { left: 5,  duration: 6.0, delay: 0.0, emoji: '🌸' },
  { left: 14, duration: 7.5, delay: 1.0, emoji: '🪷' },
  { left: 23, duration: 5.5, delay: 0.4, emoji: '🌸' },
  { left: 32, duration: 8.0, delay: 2.2, emoji: '🌺' },
  { left: 41, duration: 6.2, delay: 0.7, emoji: '🪷' },
  { left: 50, duration: 7.0, delay: 3.1, emoji: '🌸' },
  { left: 59, duration: 5.8, delay: 1.5, emoji: '🌺' },
  { left: 68, duration: 6.8, delay: 0.2, emoji: '🪷' },
  { left: 77, duration: 5.2, delay: 2.6, emoji: '🌸' },
  { left: 86, duration: 7.3, delay: 1.1, emoji: '🌺' },
  { left: 93, duration: 5.9, delay: 3.8, emoji: '🪷' },
  { left: 2,  duration: 6.5, delay: 2.9, emoji: '🌸' },
]

export default function EnvelopeAnimation({ guestName, onOpen }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [isOpened, setIsOpened] = useState(false)

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    setTimeout(() => {
      setIsOpened(true)
      setTimeout(onOpen, 600)
    }, 1200)
  }

  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: 'linear-gradient(160deg, #7a2020 0%, #9b2a2a 40%, #6b1a1a 70%, #5c1515 100%)' }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
        >
          {/* Radial glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: '600px', height: '600px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Border frames */}
          <div className="absolute inset-3 pointer-events-none" style={{ border: '1px solid rgba(201,168,76,0.25)', borderRadius: '4px' }} />
          <div className="absolute inset-5 pointer-events-none" style={{ border: '1px solid rgba(201,168,76,0.12)', borderRadius: '4px' }} />

          {/* Corner lotus ornaments */}
          {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-2xl opacity-30`}>🪷</div>
          ))}

          {/* Falling petals */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {PETALS.map((p, i) => (
              <motion.div
                key={i}
                className="absolute text-xl"
                style={{ left: `${p.left}%`, top: '-20px' }}
                animate={{ y: ['0vh', '110vh'], rotate: [0, 360], opacity: [0.9, 0] }}
                transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'linear' }}
              >
                {p.emoji}
              </motion.div>
            ))}
          </div>

          {/* Oil lamp */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl mb-2 z-10"
          >
            🪔
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-center mb-1 z-10 px-4"
          >
            <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: '#c9a84c' }}>
              Auspicious Wedding Ceremony
            </p>
            <p className="font-cinzel text-xs tracking-widest uppercase" style={{ color: 'rgba(201,168,76,0.5)' }}>
              Wedding Invitation
            </p>
          </motion.div>

          {/* Gold divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center gap-3 mb-4 z-10 px-8 w-full max-w-xs"
          >
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
            <span style={{ color: '#c9a84c', fontSize: '10px' }}>✦</span>
            <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
          </motion.div>

          {/* Guest name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-center mb-6 z-10 px-6"
          >
            <p className="font-cormorant text-sm tracking-widest uppercase mb-1" style={{ color: 'rgba(201,168,76,0.7)' }}>
              A Personal Invitation For
            </p>
            <h2 className="font-great-vibes text-white" style={{ fontSize: 'clamp(2.2rem, 9vw, 3.5rem)' }}>
              {guestName}
            </h2>
          </motion.div>

          {/* Envelope */}
          <motion.div
            className="relative cursor-pointer z-10"
            onClick={handleOpen}
            whileHover={{ scale: 1.03, y: -4 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            <div className="relative" style={{ width: '300px', height: '200px' }}>
              <div
                className="absolute inset-0 rounded-lg"
                style={{
                  background: 'linear-gradient(145deg, #f5ead8, #fdf8f0)',
                  border: '2px solid #c9a84c',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,76,0.15)',
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  height: '100px',
                  background: 'linear-gradient(145deg, #ead5a8, #f5ead8)',
                  clipPath: 'polygon(0 100%, 50% 0%, 100% 100%)',
                }}
              />
              <div
                className="absolute left-0 top-0 bottom-0"
                style={{
                  width: '150px',
                  background: 'linear-gradient(135deg, #dfc898, #ead5a8)',
                  clipPath: 'polygon(0 0, 100% 50%, 0 100%)',
                }}
              />
              <div
                className="absolute right-0 top-0 bottom-0"
                style={{
                  width: '150px',
                  background: 'linear-gradient(225deg, #dfc898, #ead5a8)',
                  clipPath: 'polygon(100% 0, 0 50%, 100% 100%)',
                }}
              />
              <motion.div
                className="absolute top-0 left-0 right-0"
                style={{
                  height: '110px',
                  background: 'linear-gradient(180deg, #f5ead8, #dfc898)',
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  zIndex: 10,
                  transformOrigin: 'top center',
                }}
                animate={isOpening ? { rotateX: -180, opacity: 0 } : { rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
              />


              <AnimatePresence>
                {isOpening && (
                  <motion.div
                    className="absolute left-0 right-0"
                    style={{ zIndex: 5, bottom: '12px' }}
                    initial={{ y: 0, opacity: 0 }}
                    animate={{ y: -20, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
                  >
                    <div className="text-center">
                      <p
                        className="font-great-vibes"
                        style={{ fontSize: 'clamp(1.6rem, 6vw, 2.2rem)', color: '#8b1a1a', lineHeight: 1 }}
                      >
                        Nethmi & Dasun
                      </p>
                      <p className="font-cinzel text-xs tracking-widest uppercase mt-1" style={{ color: '#c9a84c' }}>
                        15 · January · 2027
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Tap instruction */}
            <motion.div className="text-center mt-5">
              <motion.p
                className="font-cormorant text-lg tracking-wide"
                style={{ color: '#c9a84c' }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {isOpening ? 'Opening your invitation...' : 'Tap to open your invitation'}
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Bottom date */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            className="absolute bottom-8 text-center z-10"
          >
            <div className="flex items-center gap-3 justify-center mb-1">
              <div className="w-8 h-px" style={{ background: '#c9a84c', opacity: 0.4 }} />
              <span className="text-lg">🪔</span>
              <div className="w-8 h-px" style={{ background: '#c9a84c', opacity: 0.4 }} />
            </div>
            <p className="font-cinzel text-xs tracking-widest" style={{ color: 'rgba(201,168,76,0.5)' }}>
              15 · JANUARY · 2027
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

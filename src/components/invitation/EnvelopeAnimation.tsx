'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface EnvelopeProps {
  guestName: string
  onOpen: () => void
  onAudioStart?: (audio: HTMLAudioElement) => void
}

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

export default function EnvelopeAnimation({ guestName, onOpen, onAudioStart }: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false)
  const [isOpened, setIsOpened] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [audioStarted, setAudioStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/music.mp3')
    audio.loop = true
    audio.volume = 0.4
    audioRef.current = audio
    return () => { audio.pause() }
  }, [])

  const handleOpen = () => {
    if (isOpening) return
    const audio = audioRef.current
    if (audio) {
      audio.play().then(() => {
        setAudioStarted(true)
        onAudioStart?.(audio)
      }).catch(() => {})
    }
    setIsOpening(true)
    setTimeout(() => {
      setIsOpened(true)
      setTimeout(onOpen, 600)
    }, 1200)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setIsMuted(prev => !prev)
  }

  return (
    <>
      <AnimatePresence>
        {!isOpened && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #f5ead8 0%, #fdf6e3 40%, #f0e0b8 70%, #e8d49a 100%)' }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
          >
          {/* Radial glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: '600px', height: '600px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,168,76,0.35) 0%, transparent 70%)',
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Border frames */}
          <div className="absolute inset-3 pointer-events-none" style={{ border: '1px solid rgba(201,168,76,0.25)', borderRadius: '4px' }} />
          <div className="absolute inset-5 pointer-events-none" style={{ border: '1px solid rgba(201,168,76,0.12)', borderRadius: '4px' }} />

          {/* Corner ornaments removed */}

          {/* Falling petals */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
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

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-center mb-1 z-10 px-4"
          >
            <p className="font-cinzel text-xs tracking-widest uppercase mb-1" style={{ color: '#a07820' }}>
              Auspicious Wedding Ceremony
            </p>
            <p className="font-cinzel text-xs tracking-widest uppercase" style={{ color: 'rgba(160,120,32,0.6)' }}>
              Wedding Invitation
            </p>
          </motion.div>

          {/* Gold divider */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-4 z-10 px-8 w-full max-w-xs"
          >
            <div className="h-px" style={{ background: 'rgba(201,168,76,0.4)' }} />
          </motion.div>

          {/* Guest name */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-center mb-6 z-10 px-6"
          >
            <p className="font-cormorant text-sm tracking-widest uppercase mb-1" style={{ color: 'rgba(160,120,32,0.8)' }}>
              A Personal Invitation For
            </p>
            <h2 className="font-great-vibes" style={{ fontSize: 'clamp(2.2rem, 9vw, 3.5rem)', color: '#5c3d0a' }}>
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
                  boxShadow: '0 6px 20px rgba(0,0,0,0.15), 0 0 12px rgba(201,168,76,0.1)',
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
                        style={{ fontSize: 'clamp(1.6rem, 6vw, 2.2rem)', color: '#a07820', lineHeight: 1 }}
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
                style={{ color: '#a07820' }}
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
              <div className="w-16 h-px" style={{ background: 'rgba(201,168,76,0.4)' }} />
            </div>
            <p className="font-cinzel text-xs tracking-widest" style={{ color: 'rgba(160,120,32,0.6)' }}>
              15 · JANUARY · 2027
            </p>
          </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Mute button always on top after audio starts */}
      {audioStarted && (
        <button
          onClick={toggleMute}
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
      )}
    </>
  )
}

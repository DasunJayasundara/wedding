'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WEDDING_DATE = new Date('2027-01-15T09:45:00+05:30')

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
    const calculate = () => {
      const now = new Date()
      const diff = WEDDING_DATE.getTime() - now.getTime()
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      })
    }
    calculate()
    const interval = setInterval(calculate, 1000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) return null

  const units = [
    { label: 'Days', value: timeLeft.days, flip: false },
    { label: 'Hours', value: timeLeft.hours, flip: false },
    { label: 'Minutes', value: timeLeft.minutes, flip: false },
    { label: 'Seconds', value: timeLeft.seconds, flip: true },
  ]

  return (
    <div className="flex gap-3 md:gap-6 justify-center flex-wrap">
      {units.map(({ label, value, flip }) => (
        <div key={label} className="text-center">
          <div
            className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-lg mb-2 overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, rgba(201,168,76,0.15), rgba(201,168,76,0.05))',
              border: '1px solid rgba(201,168,76,0.4)',
            }}
          >
            {flip ? (
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={value}
                  className="font-cinzel font-bold text-2xl md:text-3xl"
                  style={{ color: '#c9a84c', display: 'block' }}
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {String(value).padStart(2, '0')}
                </motion.span>
              </AnimatePresence>
            ) : (
              <span className="font-cinzel font-bold text-2xl md:text-3xl" style={{ color: '#c9a84c' }}>
                {String(value).padStart(2, '0')}
              </span>
            )}
          </div>
          <p className="font-cormorant text-xs md:text-sm tracking-widest uppercase" style={{ color: '#9b8060' }}>
            {label}
          </p>
        </div>
      ))}
    </div>
  )
}

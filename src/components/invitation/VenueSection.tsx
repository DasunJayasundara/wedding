'use client'

import { motion } from 'framer-motion'

const VENUE_LAT = 7.2515717
const VENUE_LNG = 80.3476394
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/ATBtZamcAK1UswPF7'

export default function VenueSection() {
  const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=7.2515717,80.3476394&destination_place_id=ChIJF8xNH3gTMzsRbqoNxLU0M8w'

  return (
    <section className="py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl mx-auto"
      >
        {/* Section header */}
        <div className="text-center mb-10">
          <p className="font-cinzel text-xs tracking-widest uppercase mb-3" style={{ color: '#c9a84c' }}>
            Venue
          </p>
          <h2 className="font-great-vibes text-4xl md:text-5xl mb-3" style={{ color: '#8b1a1a' }}>
            The Grand Walawwa
          </h2>
          <div className="ornament-divider">
            <span style={{ color: '#c9a84c' }}>✦</span>
          </div>
          <p className="font-cormorant text-xl mt-3" style={{ color: '#6b5a3e' }}>
            Sapphire Hall
          </p>
          <p className="font-cormorant text-lg" style={{ color: '#9b8060' }}>
            Kegalle, Sri Lanka
          </p>
        </div>

        {/* Map container */}
        <div
          className="rounded-lg overflow-hidden mb-6"
          style={{ border: '2px solid #c9a84c', boxShadow: '0 8px 32px rgba(201,168,76,0.2)' }}
        >
          <iframe
            src="https://maps.google.com/maps?q=7.2515717,80.3476394&z=17&output=embed"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Grand Walawwa, Kegalle"
          />
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-3">
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded font-cormorant text-base tracking-wide transition-all"
            style={{
              background: 'linear-gradient(135deg, #c9a84c, #a07830)',
              color: 'white',
              textDecoration: 'none',
            }}
          >
            <span>📍</span> Open in Maps
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded font-cormorant text-base tracking-wide transition-all"
            style={{
              background: 'transparent',
              color: '#8b1a1a',
              border: '1px solid #8b1a1a',
              textDecoration: 'none',
            }}
          >
            <span>🗺️</span> Get Directions
          </a>
        </div>


      </motion.div>
    </section>
  )
}

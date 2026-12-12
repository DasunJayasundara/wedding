'use client'

import { useState } from 'react'
import { Guest } from '@/types'
import toast from 'react-hot-toast'

interface GuestFormProps {
  guest?: Guest | null
  onClose: () => void
  onSaved: () => void
}

export default function GuestForm({ guest, onClose, onSaved }: GuestFormProps) {
  const [name, setName] = useState(guest?.name || '')
  const [maxGuests, setMaxGuests] = useState(guest?.max_guests || 1)
  const [phone, setPhone] = useState(guest?.phone || '')
  const [customMessage, setCustomMessage] = useState(guest?.custom_message || '')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) { toast.error('Name is required'); return }
    setLoading(true)

    try {
      const url = guest ? `/api/guests/${guest.id}` : '/api/guests'
      const method = guest ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          max_guests: maxGuests,
          phone: phone.trim() || null,
          custom_message: customMessage.trim() || null,
          is_active: guest?.is_active ?? true,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      toast.success(guest ? 'Guest updated' : 'Guest added')
      onSaved()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to save guest')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)' }}>
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-cinzel text-lg font-semibold" style={{ color: '#8b1a1a' }}>
            {guest ? 'Edit Guest' : 'Add Guest'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Guest / Family Name *</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="e.g. Kasun Perera & Family"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Guests *</label>
            <div className="flex gap-2 flex-wrap">
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setMaxGuests(n)}
                  className="w-10 h-10 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: maxGuests === n ? '#8b1a1a' : '#f3f4f6',
                    color: maxGuests === n ? 'white' : '#374151',
                    border: maxGuests === n ? '2px solid #8b1a1a' : '1px solid #d1d5db',
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone / WhatsApp Number</label>
            <input
              type="tel"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="+94 77 123 4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Custom Invitation Message</label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
              rows={3}
              placeholder="Leave blank to use the default message"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #8b1a1a, #5c0f0f)' }}
            >
              {loading ? 'Saving...' : guest ? 'Update' : 'Add Guest'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

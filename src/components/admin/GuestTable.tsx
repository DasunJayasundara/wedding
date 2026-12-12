'use client'

import { useState } from 'react'
import { Guest } from '@/types'
import { getInviteUrl } from '@/lib/invite-url'
import { generateWhatsAppMessage, getWhatsAppShareUrl } from '@/lib/whatsapp'
import toast from 'react-hot-toast'

interface GuestTableProps {
  guests: Guest[]
  onEdit: (guest: Guest) => void
  onRefresh: () => void
}

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  accepted: { bg: '#dcfce7', color: '#16a34a', label: 'Accepted' },
  declined: { bg: '#fee2e2', color: '#dc2626', label: 'Declined' },
  pending: { bg: '#fef9c3', color: '#d97706', label: 'Pending' },
}

export default function GuestTable({ guests, onEdit, onRefresh }: GuestTableProps) {
  const [deleting, setDeleting] = useState<string | null>(null)
  const [toggling, setToggling] = useState<string | null>(null)

  const copyLink = (guest: Guest) => {
    navigator.clipboard.writeText(getInviteUrl(guest.token))
    toast.success('Invitation link copied!')
  }

  const shareWhatsApp = (guest: Guest) => {
    if (!guest.phone) {
      toast.error('No phone number saved for this guest')
      return
    }
    const message = generateWhatsAppMessage(guest)
    const url = getWhatsAppShareUrl(guest.phone, message)
    window.open(url, '_blank')
  }

  const shareWhatsAppManual = (guest: Guest) => {
    const message = generateWhatsAppMessage(guest)
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  const deleteGuest = async (guest: Guest) => {
    if (!confirm(`Delete invitation for "${guest.name}"? This cannot be undone.`)) return
    setDeleting(guest.id)
    try {
      const res = await fetch(`/api/guests/${guest.id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      toast.success('Guest deleted')
      onRefresh()
    } catch {
      toast.error('Failed to delete guest')
    } finally {
      setDeleting(null)
    }
  }

  const toggleActive = async (guest: Guest) => {
    setToggling(guest.id)
    try {
      const res = await fetch(`/api/guests/${guest.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...guest, is_active: !guest.is_active }),
      })
      if (!res.ok) throw new Error('Update failed')
      toast.success(guest.is_active ? 'Invitation deactivated' : 'Invitation activated')
      onRefresh()
    } catch {
      toast.error('Failed to update guest')
    } finally {
      setToggling(null)
    }
  }

  const markSent = async (guest: Guest) => {
    try {
      await fetch(`/api/guests/${guest.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mark_sent: true }),
      })
      onRefresh()
    } catch {
      toast.error('Failed to mark as sent')
    }
  }

  if (guests.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-3">💌</div>
        <p className="font-cormorant text-lg">No guests yet. Add your first guest above.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
            {['Guest Name', 'Max', 'RSVP', 'Confirmed', 'Sent', 'Actions'].map((h) => (
              <th key={h} className="text-left py-3 px-3 font-cinzel text-xs tracking-wider text-gray-500 uppercase">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => {
            const rsvpStatus = guest.rsvp?.status || 'pending'
            const style = STATUS_STYLES[rsvpStatus]
            return (
              <tr
                key={guest.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                style={{ opacity: guest.is_active ? 1 : 0.5 }}
              >
                <td className="py-3 px-3">
                  <div className="font-medium text-gray-900">{guest.name}</div>
                  {guest.phone && <div className="text-xs text-gray-400">{guest.phone}</div>}
                </td>
                <td className="py-3 px-3 text-center font-medium text-gray-700">{guest.max_guests}</td>
                <td className="py-3 px-3">
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium"
                    style={{ background: style.bg, color: style.color }}
                  >
                    {style.label}
                  </span>
                </td>
                <td className="py-3 px-3 text-center text-gray-700">
                  {guest.rsvp?.confirmed_count ?? '—'}
                </td>
                <td className="py-3 px-3">
                  {guest.invitation_sent ? (
                    <span className="text-xs text-green-600">✓ Sent</span>
                  ) : (
                    <span className="text-xs text-gray-400">Not sent</span>
                  )}
                </td>
                <td className="py-3 px-3">
                  <div className="flex gap-1 flex-wrap">
                    <button
                      onClick={() => copyLink(guest)}
                      title="Copy invitation link"
                      className="px-2 py-1 rounded text-xs bg-amber-50 text-amber-700 hover:bg-amber-100 transition-all"
                    >
                      🔗 Copy
                    </button>
                    <button
                      onClick={() => {
                        shareWhatsApp(guest)
                        if (!guest.invitation_sent) markSent(guest)
                      }}
                      title="Share via WhatsApp"
                      className="px-2 py-1 rounded text-xs bg-green-50 text-green-700 hover:bg-green-100 transition-all"
                    >
                      📱 WA
                    </button>
                    {!guest.phone && (
                      <button
                        onClick={() => {
                          shareWhatsAppManual(guest)
                          if (!guest.invitation_sent) markSent(guest)
                        }}
                        title="Share via WhatsApp (no phone)"
                        className="px-2 py-1 rounded text-xs bg-green-50 text-green-700 hover:bg-green-100 transition-all"
                      >
                        📤 Share
                      </button>
                    )}
                    <button
                      onClick={() => onEdit(guest)}
                      title="Edit guest"
                      className="px-2 py-1 rounded text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 transition-all"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => toggleActive(guest)}
                      disabled={toggling === guest.id}
                      title={guest.is_active ? 'Deactivate' : 'Activate'}
                      className="px-2 py-1 rounded text-xs bg-gray-50 text-gray-700 hover:bg-gray-100 transition-all"
                    >
                      {guest.is_active ? '🔒' : '🔓'}
                    </button>
                    <button
                      onClick={() => deleteGuest(guest)}
                      disabled={deleting === guest.id}
                      title="Delete guest"
                      className="px-2 py-1 rounded text-xs bg-red-50 text-red-700 hover:bg-red-100 transition-all"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

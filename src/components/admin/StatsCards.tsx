'use client'

import { AttendeeStats } from '@/types'

interface StatsCardsProps {
  stats: AttendeeStats
}

export default function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      label: 'Total Invitations',
      value: stats.total_invitations,
      icon: '💌',
      color: '#8b1a1a',
      bg: 'rgba(139,26,26,0.08)',
    },
    {
      label: 'Total Invited Guests',
      value: stats.total_invited_guests,
      icon: '👥',
      color: '#c9a84c',
      bg: 'rgba(201,168,76,0.08)',
    },
    {
      label: 'Accepted',
      value: stats.total_accepted_invitations,
      icon: '✅',
      color: '#16a34a',
      bg: 'rgba(22,163,74,0.08)',
    },
    {
      label: 'Declined',
      value: stats.total_declined_invitations,
      icon: '❌',
      color: '#dc2626',
      bg: 'rgba(220,38,38,0.08)',
    },
    {
      label: 'Pending',
      value: stats.total_pending_invitations,
      icon: '⏳',
      color: '#d97706',
      bg: 'rgba(217,119,6,0.08)',
    },
    {
      label: 'Confirmed Attendees',
      value: stats.total_confirmed_attendees,
      icon: '🎉',
      color: '#7c3aed',
      bg: 'rgba(124,58,237,0.08)',
    },
    {
      label: 'Response Rate',
      value: `${stats.response_percentage}%`,
      icon: '📊',
      color: '#0891b2',
      bg: 'rgba(8,145,178,0.08)',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {cards.map(({ label, value, icon, color, bg }) => (
        <div
          key={label}
          className="p-4 rounded-xl"
          style={{ background: bg, border: `1px solid ${color}30` }}
        >
          <div className="text-2xl mb-2">{icon}</div>
          <div className="font-cinzel text-2xl font-bold mb-1" style={{ color }}>
            {value}
          </div>
          <div className="font-cormorant text-sm" style={{ color: '#6b5a3e' }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  )
}

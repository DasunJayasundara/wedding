'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Guest, AttendeeStats } from '@/types'
import StatsCards from '@/components/admin/StatsCards'
import GuestTable from '@/components/admin/GuestTable'
import GuestForm from '@/components/admin/GuestForm'
import ImportGuests from '@/components/admin/ImportGuests'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const router = useRouter()
  const [guests, setGuests] = useState<Guest[]>([])
  const [stats, setStats] = useState<AttendeeStats | null>(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editGuest, setEditGuest] = useState<Guest | null>(null)
  const [activeTab, setActiveTab] = useState<'guests' | 'import'>('guests')
  const [filter, setFilter] = useState<'all' | 'accepted' | 'declined' | 'pending'>('all')

  const fetchData = useCallback(async () => {
    try {
      const [guestsRes, statsRes] = await Promise.all([
        fetch(`/api/guests?search=${encodeURIComponent(search)}`),
        fetch('/api/notifications/stats'),
      ])

      if (guestsRes.status === 401 || statsRes.status === 401) {
        router.push('/admin/login')
        return
      }

      const guestsData = await guestsRes.json()
      const statsData = await statsRes.json()
      setGuests(guestsData.guests || [])
      setStats(statsData)
    } catch {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [search, router])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleLogout = async () => {
    await fetch('/api/auth', { method: 'DELETE' })
    router.push('/admin/login')
  }

  const handleExport = () => {
    window.open('/api/export', '_blank')
  }

  const filteredGuests = guests.filter((g) => {
    if (filter === 'all') return true
    const status = g.rsvp?.status || 'pending'
    return status === filter
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-cinzel text-xl font-semibold" style={{ color: '#8b1a1a' }}>
              Wedding Admin
            </h1>
            <p className="font-great-vibes text-lg" style={{ color: '#c9a84c' }}>
              Nethmi & Dasun · 15 January 2027
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-all"
            >
              📊 Export CSV
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        {stats && <StatsCards stats={stats} />}

        {/* Guest Management Card */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Card header */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex gap-2">
                {(['guests', 'import'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize"
                    style={{
                      background: activeTab === tab ? '#8b1a1a' : '#f3f4f6',
                      color: activeTab === tab ? 'white' : '#374151',
                    }}
                  >
                    {tab === 'guests' ? '👥 Guests' : '📂 Import'}
                  </button>
                ))}
              </div>
              {activeTab === 'guests' && (
                <button
                  onClick={() => { setEditGuest(null); setShowForm(true) }}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all"
                  style={{ background: 'linear-gradient(135deg, #8b1a1a, #5c0f0f)' }}
                >
                  + Add Guest
                </button>
              )}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'import' ? (
              <ImportGuests onImported={fetchData} />
            ) : (
              <>
                {/* Search & filter */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <input
                    type="text"
                    placeholder="Search guests..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <div className="flex gap-2 flex-wrap">
                    {(['all', 'accepted', 'declined', 'pending'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className="px-3 py-2 rounded-lg text-xs font-medium capitalize transition-all"
                        style={{
                          background: filter === f ? '#8b1a1a' : '#f3f4f6',
                          color: filter === f ? 'white' : '#374151',
                        }}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {loading ? (
                  <div className="text-center py-12 text-gray-400">Loading guests...</div>
                ) : (
                  <GuestTable
                    guests={filteredGuests}
                    onEdit={(g) => { setEditGuest(g); setShowForm(true) }}
                    onRefresh={fetchData}
                  />
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Guest form modal */}
      {showForm && (
        <GuestForm
          guest={editGuest}
          onClose={() => { setShowForm(false); setEditGuest(null) }}
          onSaved={() => { setShowForm(false); setEditGuest(null); fetchData() }}
        />
      )}
    </div>
  )
}

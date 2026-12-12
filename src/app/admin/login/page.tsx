'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export default function AdminLoginPage() {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (!res.ok) {
        const data = await res.json()
        toast.error(data.error || 'Invalid password')
        return
      }
      router.push('/admin/dashboard')
    } catch {
      toast.error('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #2c1810 0%, #5c0f0f 50%, #2c1810 100%)' }}
    >
      <div
        className="w-full max-w-sm p-8 rounded-xl"
        style={{
          background: 'linear-gradient(145deg, #fdf8f0, #f5ead8)',
          border: '2px solid #c9a84c',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}
      >
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">💍</div>
          <h1 className="font-cinzel text-xl font-semibold mb-1" style={{ color: '#8b1a1a' }}>
            Admin Portal
          </h1>
          <p className="font-great-vibes text-2xl" style={{ color: '#c9a84c' }}>
            Nethmi & Dasun
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-cormorant text-sm tracking-widest uppercase mb-2" style={{ color: '#9b8060' }}>
              Password
            </label>
            <input
              type="password"
              className="invitation-input"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded font-cinzel text-sm tracking-widest uppercase transition-all disabled:opacity-50"
            style={{
              background: 'linear-gradient(135deg, #8b1a1a, #5c0f0f)',
              color: 'white',
              border: 'none',
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

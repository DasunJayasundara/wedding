'use client'

import { useState, useRef } from 'react'
import Papa from 'papaparse'
import toast from 'react-hot-toast'

interface ImportGuestsProps {
  onImported: () => void
}

export default function ImportGuests({ onImported }: ImportGuestsProps) {
  const [preview, setPreview] = useState<{ name: string; max_guests: number; phone: string }[]>([])
  const [importing, setImporting] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const rows = (results.data as Record<string, string>[]).map((row) => ({
          name: row['name'] || row['Name'] || row['Guest Name'] || '',
          max_guests: Number(row['max_guests'] || row['Max Guests'] || row['max guests'] || 1),
          phone: row['phone'] || row['Phone'] || row['WhatsApp'] || '',
          custom_message: row['custom_message'] || row['Message'] || '',
        })).filter((r) => r.name.trim())
        setPreview(rows)
      },
      error: () => toast.error('Failed to parse CSV file'),
    })
  }

  const handleImport = async () => {
    if (preview.length === 0) return
    setImporting(true)
    try {
      const res = await fetch('/api/guests/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guests: preview }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      toast.success(`${data.imported} guests imported successfully`)
      setPreview([])
      if (fileRef.current) fileRef.current.value = ''
      onImported()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Import failed')
    } finally {
      setImporting(false)
    }
  }

  const downloadTemplate = () => {
    const csv = 'name,max_guests,phone,custom_message\nKasun Perera & Family,4,+94771234567,\nNimal Silva,2,+94712345678,'
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'guest-import-template.csv'
    a.click()
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-3 flex-wrap">
        <label className="cursor-pointer px-4 py-2 rounded-lg text-sm font-medium bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-all">
          📂 Choose CSV File
          <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={handleFile} />
        </label>
        <button
          onClick={downloadTemplate}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100 transition-all"
        >
          📥 Download Template
        </button>
      </div>

      {preview.length > 0 && (
        <div>
          <p className="text-sm text-gray-600 mb-2">{preview.length} guests ready to import:</p>
          <div className="max-h-40 overflow-y-auto border border-gray-200 rounded-lg">
            <table className="w-full text-xs">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="text-left px-3 py-2 text-gray-500">Name</th>
                  <th className="text-left px-3 py-2 text-gray-500">Max</th>
                  <th className="text-left px-3 py-2 text-gray-500">Phone</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((g, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="px-3 py-2">{g.name}</td>
                    <td className="px-3 py-2">{g.max_guests}</td>
                    <td className="px-3 py-2">{g.phone || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={handleImport}
            disabled={importing}
            className="mt-3 px-6 py-2 rounded-lg text-sm font-medium text-white transition-all disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #8b1a1a, #5c0f0f)' }}
          >
            {importing ? 'Importing...' : `Import ${preview.length} Guests`}
          </button>
        </div>
      )}
    </div>
  )
}

'use client'

import { useEffect, useState } from 'react'

export default function SaveResults() {
  const [best, setBest] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState<null | { seconds: number; id: number }>(
    null
  )
  const [error, setError] = useState<string | null>(null)

  // Optional: read student info from your existing localStorage keys
  const [player, setPlayer] = useState<string>('')

  useEffect(() => {
    try {
      const bestStr = localStorage.getItem('escape_best')
      const s = bestStr ? parseInt(bestStr, 10) : NaN
      setBest(Number.isFinite(s) ? s : null)

      const name = localStorage.getItem('cwa-student-name') || ''
      const num = localStorage.getItem('cwa-student-number') || ''
      const combined = [name, num].filter(Boolean).join(' · ')
      setPlayer(combined)
    } catch {
      // ignore
    }
  }, [])

  async function handleSave() {
    if (!best) return
    setSaving(true)
    setError(null)
    setSaved(null)
    try {
      const res = await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seconds: best, player }),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        throw new Error(j?.error || `HTTP ${res.status}`)
      }
      const j = await res.json()
      setSaved({ id: j.id, seconds: j.seconds })
    } catch (e: any) {
      setError(e?.message || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="card" style={{ marginTop: 12, padding: 16 }}>
      <h3 style={{ marginTop: 0 }}>Save Best Time</h3>
      <p style={{ margin: '8px 0' }}>
        {best != null ? (
          <>
            Your current <strong>best time</strong> is{' '}
            <strong>{best}s</strong>
          </>
        ) : (
          <>No best time yet — finish once to set it.</>
        )}
      </p>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button
          className="btn primary"
          disabled={best == null || saving}
          onClick={handleSave}
        >
          {saving ? 'Saving…' : 'Save to server'}
        </button>

        <input
          className="input"
          style={{ maxWidth: 300 }}
          placeholder="Optional: name / student #"
          value={player}
          onChange={(e) => setPlayer(e.target.value)}
        />
      </div>

      {saved && (
        <p style={{ color: 'var(--fg)', marginTop: 8 }}>
          ✅ Saved (id {saved.id}) — {saved.seconds}s
        </p>
      )}
      {error && (
        <p style={{ color: 'tomato', marginTop: 8 }}>❌ {error}</p>
      )}
    </div>
  )
}

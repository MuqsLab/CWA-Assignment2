'use client'
import { useState, useEffect } from 'react'

export default function FeedbackPage() {
  const [text, setText] = useState('')
  const [feedbacks, setFeedbacks] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load feedbacks
  useEffect(() => {
    fetch('/api/feedback')
      .then(res => res.json())
      .then(data => setFeedbacks(data))
      .catch(() => setError('Failed to load feedback'))
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      if (!res.ok) throw new Error('Request failed')
      const newFeedback = await res.json()
      setFeedbacks([newFeedback, ...feedbacks])
      setText('')
    } catch {
      setError('Failed to submit feedback')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container" style={{paddingTop: '2rem'}}>
      <h1>💬 Feedback</h1>
      <p>Leave your thoughts about the site below.</p>

      <form onSubmit={handleSubmit} style={{display:'flex', gap:8, marginTop:12}}>
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Type your feedback..."
          style={{flex:1, padding:8}}
        />
        <button type="submit" disabled={loading} style={{padding:'8px 16px'}}>
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>

      {error && <p style={{color:'red', marginTop:8}}>{error}</p>}

      <div style={{marginTop:24}}>
        {feedbacks.length === 0 ? (
          <p>No feedback yet.</p>
        ) : (
          <ul style={{listStyle:'none', padding:0}}>
            {feedbacks.map((f) => (
              <li key={f.id} style={{marginBottom:8, borderBottom:'1px solid #444', paddingBottom:8}}>
                {f.text} <br/>
                <small style={{opacity:0.6}}>{new Date(f.createdAt).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

'use client'
// Edited by Muqtada Al-Abbooda on 14/08 
import { useEffect, useMemo, useState } from 'react'

export default function AboutPage() {
  const [name, setName] = useState('Muqtada Al-Abbooda')
  const [num, setNum] = useState('21611156')
  const [videoUrl, setVideoUrl] = useState('')

  useEffect(() => {
    const lsName = localStorage.getItem('cwa-student-name')
    const lsNum = localStorage.getItem('cwa-student-number')
    const lsVid = localStorage.getItem('cwa-video-url')
    if (lsName) setName(lsName)
    if (lsNum) setNum(lsNum)
    if (lsVid) setVideoUrl(lsVid)
  }, [])

  function save() {
    localStorage.setItem('cwa-student-name', name)
    localStorage.setItem('cwa-student-number', num)
    localStorage.setItem('cwa-video-url', videoUrl)
    alert('Saved! Your details now show on all pages.')
  }

  const isMp4 = useMemo(() => /\.mp4(\?|#|$)/i.test(videoUrl), [videoUrl])
  const hasLink = useMemo(() => /^https?:\/\//i.test(videoUrl), [videoUrl])

  return (
    <div className="grid" style={{ gap: 16 }}>
      {/* Your details */}
      <div className="card">
        <h1 style={{ marginTop: 0 }}>About</h1>
        <p>These details appear in the top-left badge and in the footer.</p>
        <p>I built this app to make it easier to create Moodle-ready tabs with clean design and accessibility features.</p>

        <div className="grid" style={{ gridTemplateColumns: '1fr', gap: 12 }}>
          <label>
            <div style={{ marginBottom: 6 }}>Student Name</div>
            <input className="input" value={name} onChange={e => setName(e.target.value)} />
          </label>
          <label>
            <div style={{ marginBottom: 6 }}>Student Number</div>
            <input className="input" value={num} onChange={e => setNum(e.target.value)} />
          </label>
          <label>
            <div style={{ marginBottom: 6 }}>Walkthrough Video URL (Mp4, YouTube...ect)</div>
            <input
              className="input"
              value={videoUrl}
              onChange={e => setVideoUrl(e.target.value)}
              placeholder="https://example.com/video.mp4 or https://youtube.com/..."
            />
          </label>
          <button className="btn primary" onClick={save}>Save</button>
        </div>
      </div>

      {/* How to use section */}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>How to use this site</h2>
        <ul style={{ marginTop: 8 }}>
          <li>Open <strong>Tabs</strong> from the top menu.</li>
          <li>Use <strong>＋</strong> / <strong>－</strong> to add/remove tabs (max 15).</li>
          <li>Click a tab to edit its <em>Heading</em> and <em>Content</em> (simple HTML allowed).</li>
          <li>Tabs auto-save in <code>localStorage</code> (they stay after refresh).</li>
          <li>Click <strong>Generate Inline Output (Moodle-ready)</strong>.</li>
          <li>Download <strong>hello.html</strong> (webpage) or <strong>tabs-output.txt</strong> (.txt version).</li>
          <li>Use presets <strong>1 / 3 / 5</strong> to make the example outputs quickly.</li>
          <li>Theme toggle = Light/Dark; hamburger shows on small screens.</li>
          <li>A cookie remembers your last visited page.</li>
        </ul>
      </div>

      {/* Troubleshooting */}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Troubleshooting</h2>
        <ul style={{ marginTop: 8 }}>

          <li><strong>Details didn’t update?</strong> Click <em>Save</em>, then refresh the page.</li>
          <li><strong>Download buttons disabled?</strong> Click <em>Generate</em> first on the Tabs page.</li>
          <li><strong>Output looks different?</strong> That’s expected: the generated file uses <em>inline CSS only</em> (no external styles).</li>
          <li>If you’re still stuck, try clearing your browser cache and reloading.</li>

        </ul>
      </div>
    </div>
  )
}

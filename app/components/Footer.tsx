'use client'
import { useEffect, useState } from 'react'

export default function Footer() {
  const [dateStr, setDateStr] = useState('')
  useEffect(() => {
    const now = new Date()
    setDateStr(now.toLocaleDateString())
  }, [])

  const [name, setName] = useState('Muqtada Al-Abbooda')
  const [num, setNum] = useState('21611156')
  useEffect(() => {
    const lsName = localStorage.getItem('cwa-student-name')
    const lsNum = localStorage.getItem('cwa-student-number')
    if (lsName) setName(lsName)
    if (lsNum) setNum(lsNum)
  }, [])

  return (
    <footer className="footer">
      <div
        className="container"
        style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}
      >
        <div>© {new Date().getFullYear()} {name} · {num} · {dateStr}</div>
        <div style={{ color: 'var(--muted)' }}>Built by Muqtada for CSE3CWA Assignment 1</div>
      </div>
    </footer>
  )
}

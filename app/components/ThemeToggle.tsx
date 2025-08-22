'use client'
// Edited by Muqtada Al-Abbooda
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light'|'dark'>('light')

  // localStorage and color-scheme
  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('cwa-theme') : null
    const preferredDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    const t = (stored as 'light'|'dark') || (preferredDark ? 'dark' : 'light')
    setTheme(t)
    document.documentElement.setAttribute('data-theme', t)
  }, [])

  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('cwa-theme', next)
  }

  return (
    <button className="btn" aria-label="Toggle theme" onClick={toggle}>
      {theme === 'light' ? '🌞 Light' : '🌙 Dark'}
    </button>
  )
}
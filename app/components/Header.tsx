'use client'
// Edited by Muqtada Al-Abbooda
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { setCookie } from '../utils/cookies'
import ThemeToggle from './ThemeToggle'
import StudentBadge from './StudentBadge'

const links = [
  { href: '/', label: 'Home' },
  { href: '/tabs', label: 'Tabs' },
  { href: '/about', label: 'About' },
  { href: '/escape-room', label: 'Escape Room' },
  { href: '/coding-races', label: 'Coding Races' },
  { href: '/court-room', label: 'Court Room' },
  { href: '/feedback', label: 'Feedback' },      // NEW: API/DB demo page
  { href: '/scores', label: 'Scores' },          // Optional: leaderboard (if you add it)
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // remember last route for rubric (cookies/localStorage)
  useEffect(() => {
    setCookie('cwa-last-route', pathname || '/')
  }, [pathname])

  // close mobile menu on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const menuLabel = open ? 'Close menu' : 'Open menu'

  return (
    <header className="header">
      <div className="navbar container" role="navigation" aria-label="Main">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button
            type="button"
            aria-label={menuLabel}
            aria-expanded={open}
            aria-controls="mobilemenu"
            className="hamburger"
            onClick={() => setOpen(v => !v)}
          >
            <span className="ham-lines" />
          </button>
          <Link href="/" className="brand">Muqtada&apos;s Tabs Builder</Link>
        </div>

        <nav className="navlinks" aria-label="Primary">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <ThemeToggle />
      </div>

      {/* Mobile menu */}
      <div id="mobilemenu" className={`mobilemenu ${open ? 'open' : ''}`}>
        <div
          className="container"
          style={{ paddingTop: 8, paddingBottom: 8, display: 'grid', gap: 8 }}
        >
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === l.href ? 'page' : undefined}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <StudentBadge />
    </header>
  )
}

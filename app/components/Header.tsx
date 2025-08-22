'use client'
// Edited by Muqtada Al-Abbooda 
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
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
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setCookie('cwa-last-route', pathname || '/')
  }, [pathname])

  return (
    <header className="header">
      <div className="navbar container" role="navigation" aria-label="Main">
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <button
            aria-label="Open menu"
            aria-expanded={open}
            className="hamburger"
            onClick={() => setOpen(v => !v)}
          >
            <span className="ham-lines" />
          </button>
          <Link href="/" className="brand">Muqtada's Tabs Builder</Link>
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
      <div className={`mobilemenu ${open ? 'open' : ''}`}>
        <div className="container" style={{paddingTop:8, paddingBottom:8, display:'grid', gap:8}}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <StudentBadge />
    </header>
  )
}
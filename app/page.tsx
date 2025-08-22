'use client'
// Edited by Muqtada Al-Abbooda
import Link from 'next/link'
import { useEffect } from 'react'
import { getCookie } from './utils/cookies'
import { usePathname, useRouter } from 'next/navigation'

export default function HomePage() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const last = getCookie('cwa-last-route')
    if (pathname === '/' && last && last !== '/') {
      router.replace(last)
    }
  }, [pathname, router])

  return (
    <div className="grid" style={{gap:16}}>
      <div className="card">
        <h1 style={{marginTop:0}}>Welcome 👋</h1>
        <p>
          This app generates <strong>pure inline HTML + JS</strong> for a tabbed interface you can paste into Moodle.
          I built it for my CSE3CWA Assignment 1 with accessibility and a clean design.
        </p>
        <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
          <Link className="btn primary" href="/tabs">Open Tabs Builder</Link>
          <Link className="btn" href="/about">About Page</Link>
        </div>
      </div>

      <div className="card">
        <h2 style={{marginTop:0}}>Checklist</h2>
        <ul>
          <li>Nav Bar, Header, Footer, About page</li>
          <li>Dark/Light Theme toggle</li>
          <li>Hamburger Menu with CSS transform</li>
          <li>Tabs builder: up to 15 tabs, +/- tabs, editable headings & content</li>
          <li>Tabs saved to <code>localStorage</code></li>
          <li>Output: <em>inline</em> CSS only, no classes, copy or download <code>hello.html</code> / <code>tabs-output.txt</code></li>
          <li>Cookies remember which page you were on</li>
          <li>Accessibility: roles, aria- attributes, keyboard support</li>
        </ul>
      </div>
    </div>
  )
}

'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

export default function Breadcrumbs() {
  const pathname = usePathname()
  const parts = (pathname || '/').split('/').filter(Boolean)
  const crumbs = parts.map((p, idx) => ({
    label: p.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    href: '/' + parts.slice(0, idx+1).join('/')
  }))
  return (
    <nav aria-label="Breadcrumb" className="container" style={{paddingTop:8}}>
      <ol style={{display:'flex', gap:8, flexWrap:'wrap', listStyle:'none', padding:0, margin:0, fontSize:13, color:'var(--muted)'}}>
        <li><Link href="/">Home</Link></li>
        {crumbs.map(c => <li key={c.href}>/ <Link href={c.href}>{c.label}</Link></li>)}
      </ol>
    </nav>
  )
}
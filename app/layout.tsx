import './globals.css'
import type { Metadata } from 'next'
import Header from './components/Header'
import Footer from './components/Footer'
import Breadcrumbs from './components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'CWA Tabs Builder',
  description: 'CSE3CWA Assignment 1 — Tabs generator for Moodle (inline CSS only)',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* Added data-grammarly to prevent Grammarly or browser extensions from altering DOM */}
      <body suppressHydrationWarning data-grammarly="false">
        <Header />
        <Breadcrumbs />
        <main className="container" style={{ paddingTop: 16 }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

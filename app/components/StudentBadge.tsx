'use client'
import { useEffect, useState } from 'react'

/** Update these defaults or set in localStorage: cwa-student-name, cwa-student-number */
const DEFAULT_NAME = 'Muqtada Al-Abbooda'
const DEFAULT_NUMBER = '21611156'

export default function StudentBadge() {
  const [name, setName] = useState(DEFAULT_NAME)
  const [num, setNum] = useState(DEFAULT_NUMBER)

  useEffect(() => {
    const lsName = localStorage.getItem('cwa-student-name')
    const lsNum = localStorage.getItem('cwa-student-number')
    if (lsName) setName(lsName)
    if (lsNum) setNum(lsNum)
  }, [])

  return (
    <div style={{position:'fixed', left:10, top:10, zIndex:60, fontSize:12, opacity:.8, pointerEvents:'none'}} aria-live="polite">
      <span style={{padding:'6px 8px', border:'1px solid var(--border)', background:'var(--card)', borderRadius:10}}>
        {num} • {name}
      </span>
    </div>
  )
}
import { useEffect, useRef, useState } from 'react'
import { resumes } from './resumes'

const INK = '#ffffff'
const ACCENT = '#C98A54'

export default function ResumeMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '999px', border: `1px solid ${open ? ACCENT : 'rgba(255,255,255,0.28)'}`, background: open ? 'rgba(201,138,84,0.1)' : 'transparent', fontSize: '13px', fontWeight: 600, color: INK, cursor: 'pointer', transition: 'border-color 0.2s ease, background 0.2s ease' }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v13m0 0-4-4m4 4 4-4M4 20h16" /></svg>
        Resume
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}><path d="M6 9l6 6 6-6" /></svg>
      </button>

      {open && (
        <div
          role="menu"
          style={{ position: 'absolute', right: 0, top: 'calc(100% + 10px)', minWidth: '220px', padding: '6px', borderRadius: '12px', background: 'rgba(14,14,18,0.96)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.14)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}
        >
          {resumes.map((r) => (
            <a
              key={r.file}
              role="menuitem"
              href={r.file}
              download={r.name}
              onClick={() => setOpen(false)}
              style={{ display: 'block', padding: '10px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.85)', textDecoration: 'none', transition: 'background 0.15s ease, color 0.15s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,138,84,0.14)'; (e.currentTarget as HTMLAnchorElement).style.color = INK }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.85)' }}
            >
              {r.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

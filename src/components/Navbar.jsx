import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data/content'
import { site } from '../config/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach((n) => {
      const el = document.getElementById(n.toLowerCase())
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const links = nav.map((n) => {
    const id = n.toLowerCase()
    return (
      <li key={id}>
        <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}
          className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-accent ${active === id ? 'text-accent' : 'text-body'}`}>
          {n}
        </a>
      </li>
    )
  })

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5 font-display font-bold text-ink">
          <svg viewBox="0 0 64 64" fill="none" className="size-9 shrink-0 rounded-lg shadow-xs" aria-hidden="true">
            <defs>
              <linearGradient id="navCard" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id="navLine" x1="14" y1="42" x2="50" y2="16" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#navCard)" />
            <rect x="14" y="42" width="8" height="10" rx="2.5" fill="#2563eb" fillOpacity="0.7" />
            <rect x="28" y="34" width="8" height="18" rx="2.5" fill="#3b82f6" fillOpacity="0.85" />
            <rect x="42" y="25" width="8" height="27" rx="2.5" fill="#38bdf8" />
            <path d="M14 27L25 38L36 25L50 15" stroke="url(#navLine)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="50" cy="15" r="4" fill="#ffffff" />
            <circle cx="50" cy="15" r="2" fill="#38bdf8" />
          </svg>
          {site.name}
        </a>
        <ul className="hidden lg:flex">{links}</ul>
        <button type="button" className="rounded-md p-2 text-ink lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <ul className="border-t border-line bg-canvas px-3 py-2 lg:hidden">{links}</ul>}
    </header>
  )
}

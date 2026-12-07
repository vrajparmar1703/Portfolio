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
          <img src="/favicon.svg?v=2" alt="" width="36" height="36" className="size-9 shrink-0 rounded-lg shadow-sm" />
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

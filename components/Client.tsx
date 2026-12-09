'use client'

import { useEffect, useState } from 'react'

export function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return null
}

export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${solid ? 'bg-white/85 shadow-[0_1px_0_rgba(0,0,0,.04)] backdrop-blur-md' : 'bg-white'}`}>
      {children}
    </header>
  )
}

const MENU = [
  ['Work', '#work'],
  ['Craft', '#craft'],
  ['Process', '#process'],
]

export function MobileMenu() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        document.getElementById('menu-button')?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <div className="ml-auto md:hidden">
      <button
        id="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="px-3 py-2.5 text-sm font-semibold text-zinc-700"
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full bg-white px-5 pb-4 shadow-[0_12px_24px_-16px_rgba(0,0,0,.25)]">
        {MENU.map(([label, href]) => (
          <li key={href}>
            <a href={href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium text-zinc-800">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

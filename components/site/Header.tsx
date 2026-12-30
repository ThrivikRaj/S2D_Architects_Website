'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { usePathname } from 'next/navigation'
import { hd } from '@/lib/motion'

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/works', label: 'Works' },
  { href: '/team', label: 'Team' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

const JUSTDIAL =
  'https://www.justdial.com/Warangal/S2d-Architects-Mandal-Office-Waddepally/9999PX870-X870-190315144027-Z7Y9_BZDET'

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const progressRef = useRef<HTMLElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 12)
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        progressRef.current.style.transform = `scaleX(${max > 8 ? Math.min(1, Math.max(0, y / max)) : 0})`
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const desktopItems = pathname === '/' ? [...NAV, { href: JUSTDIAL, label: 'JustDial' }] : NAV
  const mobileItems = [
    ...NAV.map((item) => ({ ...item, mono: false })),
    { href: 'tel:+918702440192', label: '+91 870 244 0192', mono: true },
  ]

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <i ref={progressRef} />
      </div>

      <div className="mm-backdrop" data-open={open} aria-hidden="true" onClick={() => setOpen(false)} />

      <header
        className={`site-header w-full bg-surface border-b border-outline/60 sticky top-0 z-30${scrolled ? ' is-scrolled' : ''}`}
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-lg flex items-center justify-between gap-gutter-xl">
          <a
            href="/"
            className="brand-lockup hero-anim hero-fade"
            style={hd(0)}
            aria-label="S2D Architects — home"
          >
            <img src="/assets/logo.jpg" alt="S2D Architects logo" className="brand-logo" width={40} height={40} />
            <span className="font-headline text-headline-md tracking-tight text-on-surface">S2D.</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-gutter-md font-body text-body-sm text-on-surface-muted"
          >
            {desktopItems.map((item, i) => {
              const active = pathname === item.href
              return (
                <Fragment key={item.href}>
                  {i > 0 && (
                    <span
                      className="text-outline hero-anim hero-fade"
                      style={hd(110 + i * 60)}
                      aria-hidden="true"
                    >
                      /
                    </span>
                  )}
                  <a
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link hero-anim hero-rise${active ? ' is-active text-on-surface' : ' hover:text-on-surface'}`}
                    style={hd(110 + i * 60)}
                  >
                    <span className="nav-roll">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </a>
                </Fragment>
              )
            })}
          </nav>

          <div className="flex items-center gap-gutter-lg">
            <a
              href="/contact"
              className="m-ul group hidden sm:inline-flex items-center gap-gutter-xs border-b border-primary pb-gutter-xs font-label text-label-mono uppercase text-on-surface transition-colors duration-state-change hover:text-on-surface-muted hero-anim hero-rise"
              style={hd(520)}
            >
              WORK WITH US
              <span
                className="material-symbols-outlined text-body-md transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                north_east
              </span>
            </a>

            <button
              type="button"
              id="menu-button"
              ref={buttonRef}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="m-burger-btn md:hidden inline-flex items-center justify-center w-11 h-11 border border-outline bg-surface text-on-surface hero-anim hero-fade"
              style={hd(380)}
            >
              <span className="m-burger" data-open={open} aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline/60 bg-surface"
          data-open={open}
        >
          <div className="mm-clip">
            <div className="mm-pad">
              {mobileItems.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{ '--i': i } as CSSProperties}
                  className={
                    item.mono
                      ? 'block py-gutter-sm font-label text-label-mono uppercase text-on-surface-muted'
                      : 'block py-gutter-sm font-body text-body-lg text-on-surface'
                  }
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>
      </header>
    </>
  )
}

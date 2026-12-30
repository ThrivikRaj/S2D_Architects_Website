'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

type VeilState = 'idle' | 'cover' | 'covered' | 'reveal'

// Matches the CSS choreography in app/luxury.css (#veil)
const COVER_MS = 640
const REVEAL_MS = 820
const INTRO_MS = 1300
const INTRO_CAP_MS = 2800

const LABELS: Record<string, string> = {
  '/': 'Home',
  '/works': 'Works',
  '/team': 'Team',
  '/testimonials': 'Testimonials',
  '/contact': 'Contact',
}

export default function PageTransition() {
  const router = useRouter()
  const pathname = usePathname()
  const [veil, setVeil] = useState<VeilState>('idle')
  const [label, setLabel] = useState('S2D Architects')
  const [pct, setPct] = useState<number | null>(null)

  const veilRef = useRef<VeilState>('idle')
  const busy = useRef(false)
  const timers = useRef<number[]>([])
  const prefetched = useRef(new Set<string>())
  const firstPath = useRef(true)

  useEffect(() => {
    const root = document.documentElement
    const setVeilState = (s: VeilState) => {
      veilRef.current = s
      setVeil(s)
    }
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms)
      timers.current.push(id)
      return id
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Opening loader curtain (class set by the inline script in the root layout)
    let introRaf = 0
    let introLoad: (() => void) | undefined
    if (root.classList.contains('intro')) {
      if (reduced) {
        root.classList.remove('intro')
      } else {
        const start = performance.now()
        let lifted = false
        setPct(0)

        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / INTRO_MS)
          // ease-out so the counter settles gently into 100
          setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
          if (p < 1) introRaf = requestAnimationFrame(tick)
        }
        introRaf = requestAnimationFrame(tick)

        const lift = () => {
          if (lifted) return
          lifted = true
          root.classList.remove('intro')
          setVeilState('reveal')
          later(() => {
            setVeilState('idle')
            setPct(null)
          }, REVEAL_MS)
        }
        const finish = () => {
          later(lift, Math.max(0, INTRO_MS - (performance.now() - start)))
        }

        if (document.readyState === 'complete') {
          finish()
        } else {
          // Hold the curtain until the page has loaded, capped so a slow asset can never trap the visitor
          introLoad = finish
          window.addEventListener('load', finish, { once: true })
          later(lift, INTRO_CAP_MS)
        }
      }
    }

    const internalTarget = (a: HTMLAnchorElement) => {
      const href = a.getAttribute('href')
      if (!href || href.startsWith('#')) return null
      if (a.target === '_blank' || a.hasAttribute('download')) return null
      try {
        const url = new URL(href, window.location.href)
        if (url.origin !== window.location.origin) return null
        return url
      } catch {
        return null
      }
    }

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const anchor = (e.target as Element | null)?.closest?.('a') as HTMLAnchorElement | null
      if (!anchor) return
      const url = internalTarget(anchor)
      if (!url) return
      // Same page (in-page anchors, current route): leave to the browser
      if (url.pathname === window.location.pathname) return

      e.preventDefault()
      if (busy.current) return
      const next = url.pathname + url.search + url.hash
      if (reduced) {
        router.push(next)
        return
      }

      busy.current = true
      setLabel(LABELS[url.pathname] ?? 'S2D Architects')
      setVeilState('cover')
      root.classList.add('is-veiled')

      later(() => {
        if (veilRef.current === 'cover') setVeilState('covered')
      }, COVER_MS - 20)
      later(() => router.push(next), COVER_MS)

      // Watchdog: never leave the veil covering the page if navigation stalls
      later(() => {
        if (veilRef.current !== 'covered') return
        root.classList.remove('is-veiled')
        setVeilState('reveal')
        later(() => {
          setVeilState('idle')
          busy.current = false
        }, REVEAL_MS)
      }, 4000)
    }

    const onPointerOver = (e: PointerEvent) => {
      const anchor = (e.target as Element | null)?.closest?.('a') as HTMLAnchorElement | null
      if (!anchor) return
      const url = internalTarget(anchor)
      if (!url || url.pathname === window.location.pathname || prefetched.current.has(url.pathname)) return
      prefetched.current.add(url.pathname)
      router.prefetch(url.pathname)
    }

    document.addEventListener('click', onClick)
    document.addEventListener('pointerover', onPointerOver, { passive: true })

    return () => {
      if (introRaf) cancelAnimationFrame(introRaf)
      if (introLoad) window.removeEventListener('load', introLoad)
      timers.current.forEach((id) => window.clearTimeout(id))
      timers.current = []
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointerover', onPointerOver)
    }
  }, [router])

  // New route has mounted under the curtain → lift it
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false
      return
    }
    if (veilRef.current !== 'covered') return
    const root = document.documentElement
    const id = window.setTimeout(() => {
      root.classList.remove('is-veiled')
      // Next's own scroll-to-top is a no-op while the page is scroll-locked by the veil
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      veilRef.current = 'reveal'
      setVeil('reveal')
      const done = window.setTimeout(() => {
        veilRef.current = 'idle'
        setVeil('idle')
        busy.current = false
      }, REVEAL_MS)
      timers.current.push(done)
    }, 80)
    return () => window.clearTimeout(id)
  }, [pathname])

  return (
    <div id="veil" data-state={veil} aria-hidden="true">
      <div className="veil-layer veil-red" />
      <div className="veil-layer veil-ink">
        <div className="veil-inner">
          <span className="veil-mark font-serif italic">S2D.</span>
          <span className="veil-label">{label}</span>
          <span className="veil-progress">
            <span className="veil-line">
              <i
                style={
                  pct === null
                    ? undefined
                    : { transform: `scaleX(${pct / 100})`, animation: 'none' }
                }
              />
            </span>
            {pct !== null && (
              <span className="veil-pct" aria-hidden="true">
                {String(pct).padStart(2, '0')}
              </span>
            )}
          </span>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { observeReveals } from '@/lib/motion'

export default function SiteMotion() {
  const pathname = usePathname()

  // Scroll reveals: attach on every route, and pick up nodes added later (filters, streamed UI)
  useEffect(() => {
    let raf = 0
    const schedule = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        observeReveals(document)
      })
    }
    schedule()
    const main = document.querySelector('main')
    const mo = new MutationObserver(schedule)
    if (main) mo.observe(main, { childList: true, subtree: true })

    // Fallback for fast jumps (scrollbar drags): reveal anything the viewport has passed
    let scrollRaf = 0
    const sweep = () => {
      scrollRaf = 0
      const limit = window.innerHeight * 0.94
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)').forEach((el) => {
        if (el.getBoundingClientRect().top < limit) el.classList.add('is-in')
      })
    }
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(sweep)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      mo.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
    }
  }, [pathname])

  // Pointer-driven hero parallax + magnetic buttons (fine pointers only)
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return

    let px = 0
    let py = 0
    let ticking = false
    let active: HTMLElement | null = null

    const applyParallax = () => {
      ticking = false
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.bottom < -320 || r.top > window.innerHeight + 320) return
        const dx = (px - (r.left + r.width / 2)) / window.innerWidth
        const dy = (py - (r.top + r.height / 2)) / window.innerHeight
        el.style.setProperty('--px', `${(-dx * 9).toFixed(2)}px`)
        el.style.setProperty('--py', `${(-dy * 9).toFixed(2)}px`)
      })
    }

    const onPointerMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      if (!ticking) {
        ticking = true
        requestAnimationFrame(applyParallax)
      }
      if (active) {
        const r = active.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        active.style.setProperty('--mx', `${Math.max(-6, Math.min(6, dx * 0.22)).toFixed(2)}px`)
        active.style.setProperty('--my', `${Math.max(-4, Math.min(4, dy * 0.3)).toFixed(2)}px`)
      }
    }

    const release = () => {
      if (!active) return
      active.style.setProperty('--mx', '0px')
      active.style.setProperty('--my', '0px')
      active = null
    }

    const onPointerOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest?.('[data-magnetic]') as HTMLElement | null
      if (target === active) return
      release()
      active = target
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    document.addEventListener('pointerleave', release, { passive: true })

    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerleave', release)
    }
  }, [])

  return null
}

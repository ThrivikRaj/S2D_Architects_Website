import type { CSSProperties } from 'react'

// Inline custom properties consumed by app/luxury.css
// --i : stagger index   --d : extra delay (ms)   --hd : hero entrance delay (ms)   --step : stagger step
export const st = (i: number, d = 0): CSSProperties =>
  ({ '--i': i, ...(d ? { '--d': d } : {}) }) as CSSProperties

export const hd = (ms: number): CSSProperties => ({ '--hd': ms }) as CSSProperties

export const sd = (ms: number): CSSProperties => ({ '--d': ms }) as CSSProperties

export const step = (ms: number): CSSProperties => ({ '--step': `${ms}ms` }) as CSSProperties

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer?.unobserve(entry.target)
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -7% 0px' },
  )
  return observer
}

export function observeReveals(root: ParentNode = document) {
  const targets = root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')
  if (!targets.length) return
  const io = getObserver()
  if (!io) {
    targets.forEach((el) => el.classList.add('is-in'))
    return
  }
  targets.forEach((el) => io.observe(el))
}

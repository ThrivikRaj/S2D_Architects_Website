'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import Photo from './Photo'
import { hd, sd, st, step } from '@/lib/motion'

type Category = 'residential' | 'commercial' | 'interior'
type Filter = 'all' | Category

const PROJECTS: {
  id: string
  cat: Category
  no: string
  title: string
  meta: string
  slot: string
  alt: string
  aspect: string
  wrap: string
}[] = [
  {
    id: 'the-residence',
    cat: 'residential',
    no: '(001)',
    title: 'The Residence',
    meta: 'Residential — Hanamkonda, Telangana',
    slot: 'the-residence',
    alt: 'The Residence',
    aspect: 'aspect-[16/10]',
    wrap: 'col-span-12 md:col-span-5',
  },
  {
    id: 'the-courtyard-house',
    cat: 'residential',
    no: '(002)',
    title: 'The Courtyard House',
    meta: 'Residential — Warangal, Telangana',
    slot: 'the-courtyard-house',
    alt: 'The Courtyard House',
    aspect: 'aspect-square',
    wrap: 'col-span-12 md:col-span-4 md:pt-gutter-2xl',
  },
  {
    id: 'the-urban-space',
    cat: 'commercial',
    no: '(003)',
    title: 'The Urban Space',
    meta: 'Commercial — Hyderabad, Telangana',
    slot: 'the-urban-space',
    alt: 'The Urban Space',
    aspect: 'aspect-[4/5]',
    wrap: 'col-span-12 md:col-span-3',
  },
  {
    id: 'the-stone-residence',
    cat: 'residential',
    no: '(004)',
    title: 'The Stone Residence',
    meta: 'Residential — Kazipet, Telangana',
    slot: 'the-stone-residence',
    alt: 'The Stone Residence',
    aspect: 'aspect-[4/3]',
    wrap: 'col-span-12 md:col-span-4',
  },
  {
    id: 'the-contemporary-villa',
    cat: 'residential',
    no: '(005)',
    title: 'The Contemporary Villa',
    meta: 'Residential — Hanamkonda, Telangana',
    slot: 'the-contemporary-villa',
    alt: 'The Contemporary Villa',
    aspect: 'aspect-[16/9]',
    wrap: 'col-span-12 md:col-span-4 md:pt-gutter-xl',
  },
  {
    id: 'the-commercial-studio',
    cat: 'interior',
    no: '(006)',
    title: 'The Commercial Studio',
    meta: 'Interior — Warangal, Telangana',
    slot: 'the-commercial-studio',
    alt: 'The Commercial Studio',
    aspect: 'aspect-[4/3]',
    wrap: 'col-span-12 md:col-span-4',
  },
  {
    id: 'the-courtyard-pavilion',
    cat: 'residential',
    no: '(007)',
    title: 'The Courtyard Pavilion',
    meta: 'Residential — Karimnagar, Telangana',
    slot: 'the-courtyard-pavilion',
    alt: 'The Courtyard Pavilion',
    aspect: 'aspect-[16/9]',
    wrap: 'col-span-12 md:col-span-7',
  },
  {
    id: 'the-deccan-gallery',
    cat: 'interior',
    no: '(008)',
    title: 'The Deccan Gallery',
    meta: 'Interior — Hyderabad, Telangana',
    slot: 'the-deccan-gallery',
    alt: 'The Deccan Gallery',
    aspect: 'aspect-[3/4]',
    wrap: 'col-span-12 md:col-span-5 md:pt-gutter-2xl',
  },
]

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'ALL (08)' },
  { key: 'residential', label: 'RESIDENTIAL' },
  { key: 'commercial', label: 'COMMERCIAL' },
  { key: 'interior', label: 'INTERIOR' },
]

const PHOTO_HOVER =
  'rounded-none transition-transform duration-image-hover ease-image-hover group-hover:scale-105'

export default function WorksGallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const gridRef = useRef<HTMLDivElement>(null)
  const mounted = useRef(false)

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const grid = gridRef.current
    if (!grid) return
    grid.querySelectorAll<HTMLElement>('.work-item:not(.hidden)').forEach((item, i) => {
      item.classList.remove('is-entering')
      void item.offsetWidth // restart the entrance animation
      item.style.setProperty('--fi', String(i))
      item.classList.add('is-entering')
    })
  }, [filter])

  return (
    <>
      {/* Filter Bar */}
      <div
        className="works-filter flex items-center justify-between border-y border-outline py-gutter-md mb-gutter-2xl hero-anim hero-fade"
        style={hd(460)}
      >
        <div className="flex items-center gap-gutter-xl" role="group" aria-label="Filter projects by category">
          {FILTERS.map((f) => {
            const active = filter === f.key
            return (
              <button
                key={f.key}
                type="button"
                data-filter={f.key}
                aria-pressed={active}
                onClick={() => setFilter(f.key)}
                className={`filter-btn font-label text-label-mono uppercase transition-colors duration-state-change ${
                  active ? 'text-on-surface' : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                <span>{f.label}</span>
              </button>
            )
          })}
        </div>
        <span className="font-label text-label-mono uppercase text-on-surface-muted">TELANGANA, IN</span>
      </div>

      {/* Asymmetric 3-Column Portfolio Gallery */}
      <div
        id="works-grid"
        ref={gridRef}
        className="grid grid-cols-12 gap-x-gutter-xl gap-y-section-sm items-start"
        style={step(90)}
      >
        {PROJECTS.map((project, i) => {
          const visible = filter === 'all' || filter === project.cat
          return (
            <article
              key={project.id}
              data-category={project.cat}
              className={`work-item m-card ${project.wrap}${visible ? '' : ' hidden'}`}
              data-reveal="up"
              style={st(i % 4) as CSSProperties}
            >
              <a href="/contact" className="group block rounded-none">
                <Photo
                  slot={project.slot}
                  alt={project.alt}
                  wrapClassName="overflow-hidden rounded-none bg-warm-stone/20 mb-gutter-md"
                  className={`w-full ${project.aspect} ${PHOTO_HOVER}`}
                />
                <header
                  className="flex items-center gap-gutter-sm border-t border-outline/60 pt-gutter-sm"
                  data-reveal="up"
                  style={sd(160)}
                >
                  <span className="font-label text-label-mono text-on-surface-muted m-idx">{project.no}</span>
                  <h2 className="font-body text-body-lg text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    {project.title}
                  </h2>
                </header>
                <p
                  className="font-body text-body-sm text-on-surface-muted mt-gutter-xs outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  data-reveal="up"
                  style={sd(230)}
                >
                  {project.meta}
                </p>
              </a>
            </article>
          )
        })}
      </div>
    </>
  )
}

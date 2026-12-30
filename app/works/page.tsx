import type { Metadata } from 'next'
import WorksGallery from '@/components/site/WorksGallery'
import { hd, st } from '@/lib/motion'

export const metadata: Metadata = {
  title: 'Works',
  description:
    'Selected works by S2D Architects, Hanamkonda — residential, commercial and interior projects across Telangana.',
  openGraph: {
    title: 'Works — S2D Architects | Hanamkonda',
    description:
      'Selected works by S2D Architects, Hanamkonda — residential, commercial and interior projects across Telangana.',
  },
}

const COMMISSIONS = [
  { no: '(009)', name: 'Subedari Residence', cat: 'Residential', place: 'Hanamkonda, 2025' },
  { no: '(010)', name: 'Kazipet Atelier', cat: 'Commercial', place: 'Kazipet, 2025' },
  { no: '(011)', name: 'Kakatiya Loft', cat: 'Interior', place: 'Warangal, 2024' },
]

export default function WorksPage() {
  return (
    <>
      {/* WORKS HEADER & FILTER */}
      <section className="hero-section bg-surface pt-gutter-2xl pb-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-gutter-2xl">
            <div className="col-span-12 md:col-span-7">
              <span
                className="font-label text-label-mono uppercase text-on-surface-muted block mb-gutter-md hero-anim hero-rise"
                style={hd(60)}
              >
                01 — ARCHIVE &amp; PORTFOLIO
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface">
                <span className="m-mask">
                  <span className="m-mask-in hero-anim hero-mask" style={hd(150)}>
                    Works
                  </span>
                </span>
              </h1>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p
                className="font-body text-body-lg text-on-surface-muted text-pretty hero-anim hero-rise"
                style={hd(340)}
              >
                Each project reflects our commitment to purposeful design, material exploration and timeless
                architecture.
              </p>
            </div>
          </div>

          <WorksGallery />
        </div>
      </section>

      {/* COMMISSION INDEX */}
      <section className="bg-surface-elevated py-section-md border-t border-outline/60">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <span
            className="font-label text-label-mono uppercase text-on-surface-muted block mb-gutter-lg"
            data-reveal="up"
          >
            02 — ADDITIONAL COMMISSIONS
          </span>
          <ul className="divide-y divide-outline border-y border-outline">
            {COMMISSIONS.map((item, i) => (
              <li
                key={item.no}
                className="m-row py-gutter-lg grid grid-cols-12 gap-gutter-md items-center"
                data-reveal="up"
                style={st(i)}
              >
                <span className="col-span-2 font-label text-label-mono text-on-surface-muted m-row-n">{item.no}</span>
                <span className="col-span-4 font-body text-body-md text-on-surface-elevated m-row-t">{item.name}</span>
                <span className="col-span-3 font-label text-label-mono uppercase text-on-surface-muted">{item.cat}</span>
                <span className="col-span-3 font-body text-body-sm text-on-surface-muted text-right tabular-nums">
                  {item.place}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

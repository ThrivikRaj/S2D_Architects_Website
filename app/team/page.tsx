import type { Metadata } from 'next'
import Photo from '@/components/site/Photo'
import { hd, sd, st, step } from '@/lib/motion'

export const metadata: Metadata = {
  title: 'Team',
  description:
    'Meet the architects and designers of S2D Architects, Hanamkonda — founding partners and studio team.',
  openGraph: {
    title: 'Team — S2D Architects | Hanamkonda',
    description:
      'Meet the architects and designers of S2D Architects, Hanamkonda — founding partners and studio team.',
  },
}

const PARTNERS = [
  {
    no: '01 / FOUNDER',
    name: 'Ar. Siddharth Reddy',
    role: 'Principal Architect & Founder',
    copy: 'Leads architectural direction, spatial massing, and structural clarity across residential and institutional commissions.',
    slot: 'ar-siddharth-reddy',
  },
  {
    no: '02 / CO-FOUNDER',
    name: 'Ar. Divya Sharma',
    role: 'Co-Founder & Design Director',
    copy: 'Directs interior architecture, material research, and bespoke craft—ensuring every room carries warmth and restraint.',
    slot: 'ar-divya-sharma',
  },
]

const TEAM = [
  { no: '03', name: 'Ar. Karthik Varma', role: 'Senior Project Architect', slot: 'ar-karthik-varma' },
  { no: '04', name: 'Ar. Meera Nair', role: 'Lead Interior Architect', slot: 'ar-meera-nair' },
  { no: '05', name: 'Ar. Pranav Kulkarni', role: 'Design & Visualization', slot: 'ar-pranav-kulkarni' },
  { no: '06', name: 'Ar. Ananya Deshmukh', role: 'Site & Execution', slot: 'ar-ananya-deshmukh' },
]

const CAREERS = [
  { no: '01', role: 'Junior Architect', detail: 'Hanamkonda — Full-time' },
  { no: '02', role: 'Interior Designer', detail: 'Hanamkonda — Full-time' },
  { no: '03', role: '3D Visualization Intern', detail: 'Hanamkonda — 6 Months' },
]

const PHOTO_HOVER =
  'rounded-none transition-transform duration-image-hover ease-image-hover group-hover:scale-105'

export default function TeamPage() {
  return (
    <>
      {/* TEAM HERO */}
      <section className="hero-section bg-surface pt-gutter-2xl pb-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-gutter-2xl">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
              <span
                className="font-label text-label-mono uppercase text-on-surface-muted hero-anim hero-rise"
                style={hd(60)}
              >
                01 — THE PEOPLE
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
                <span className="m-mask">
                  <span className="m-mask-in hero-anim hero-mask" style={hd(160)}>
                    Minds behind
                  </span>
                </span>
                <span className="m-mask">
                  <span
                    className="m-mask-in hero-anim hero-mask font-serif text-serif-xl-mobile md:text-serif-xl italic font-normal"
                    style={hd(290)}
                  >
                    the Craft.
                  </span>
                </span>
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4 pb-gutter-sm">
              <p
                className="font-body text-body-lg text-on-surface-muted text-pretty hero-anim hero-rise"
                style={hd(480)}
              >
                A close-knit practice of architects, interior designers, and technical leads working collaboratively
                from Hanamkonda.
              </p>
            </div>
          </div>

          <Photo
            slot="s2d-architects-studio-worktable-with-physical-models-and-dra"
            alt="S2D Architects studio worktable with physical models and drawings"
            wrapClassName="overflow-hidden rounded-none bg-warm-stone/20 hero-anim hero-clip"
            className="w-full aspect-[16/9] rounded-none"
            reveal="none"
            wrapStyle={hd(320)}
            eager
          />
          <div
            className="mt-gutter-md flex items-center justify-between border-t border-outline pt-gutter-sm hero-anim hero-rise"
            style={hd(620)}
          >
            <span className="font-label text-label-mono uppercase text-on-surface-muted">S2D STUDIO COLLECTIVE</span>
            <span className="font-label text-label-mono uppercase text-on-surface-muted">HANAMKONDA, TELANGANA</span>
          </div>
        </div>
      </section>

      {/* LEADERSHIP SPOTLIGHT */}
      <section className="bg-surface-elevated py-section-sm md:py-section-lg border-y border-outline/60">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="mb-section-sm">
            <span
              className="font-label text-label-mono uppercase text-on-surface-muted block mb-gutter-md"
              data-reveal="up"
            >
              02 — LEADERSHIP
            </span>
            <h2
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-elevated"
              data-reveal="mask"
            >
              <span className="m-mask">
                <span className="m-mask-in">Founding Partners</span>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-x-gutter-2xl gap-y-section-sm" style={step(110)}>
            {PARTNERS.map((partner, i) => (
              <article
                key={partner.slot}
                className="col-span-12 md:col-span-6 grid grid-cols-12 gap-gutter-lg items-start m-card"
                data-reveal="up"
                style={st(i)}
              >
                <div className="col-span-5">
                  <Photo
                    slot={partner.slot}
                    alt={partner.name}
                    wrapClassName="overflow-hidden rounded-none bg-warm-stone/20"
                    className="w-full aspect-[3/4] rounded-none"
                  />
                </div>
                <div className="col-span-7 flex flex-col gap-gutter-md border-t border-outline pt-gutter-md">
                  <span className="font-label text-label-mono uppercase text-on-surface-muted" data-reveal="up" style={sd(180)}>
                    {partner.no}
                  </span>
                  <h3
                    className="font-headline text-headline-md text-on-surface-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(240)}
                  >
                    {partner.name}
                  </h3>
                  <p
                    className="font-label text-label-mono uppercase text-on-surface-muted outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(300)}
                  >
                    {partner.role}
                  </p>
                  <p
                    className="font-body text-body-md text-on-surface-muted text-pretty outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(360)}
                  >
                    {partner.copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STUDIO ARCHITECTS & DESIGNERS */}
      <section className="bg-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-section-sm">
            <div className="col-span-12 md:col-span-7">
              <span
                className="font-label text-label-mono uppercase text-on-surface-muted block mb-gutter-md"
                data-reveal="up"
              >
                03 — STUDIO TEAM
              </span>
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">The Team</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="font-body text-body-md text-on-surface-muted max-w-prose" data-reveal="up" style={sd(140)}>
                Architects and specialists guiding design development, visualization, and site execution.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-x-gutter-xl gap-y-section-sm" style={step(90)}>
            {TEAM.map((person, i) => (
              <article
                key={person.slot}
                className="col-span-12 md:col-span-3 group m-card"
                data-reveal="up"
                style={st(i)}
              >
                <Photo
                  slot={person.slot}
                  alt={person.name}
                  wrapClassName="overflow-hidden rounded-none bg-warm-stone/20 mb-gutter-md"
                  className={`w-full aspect-[3/4] ${PHOTO_HOVER}`}
                />
                <div className="border-t border-outline pt-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono text-on-surface-muted m-idx">{person.no}</span>
                  <h3
                    className="font-title text-title-lg text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(160)}
                  >
                    {person.name}
                  </h3>
                  <p
                    className="font-label text-label-mono uppercase text-on-surface-muted outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(220)}
                  >
                    {person.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS / JOIN THE PRACTICE */}
      <section className="bg-surface-dark text-on-surface-dark py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-section-sm">
            <div className="col-span-12 md:col-span-7">
              <span
                className="font-label text-label-mono uppercase text-on-dark-muted block mb-gutter-md"
                data-reveal="up"
              >
                04 — CAREERS
              </span>
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">Join the Practice</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="font-body text-body-md text-on-dark-muted" data-reveal="up" style={sd(140)}>
                We welcome thoughtful portfolios from architects and interior designers year-round.
              </p>
            </div>
          </div>

          <ul className="divide-y divide-outline-dark border-y border-outline-dark">
            {CAREERS.map((job, i) => (
              <li
                key={job.no}
                className="m-row group py-gutter-xl grid grid-cols-12 gap-gutter-lg items-center"
                data-reveal="up"
                style={st(i)}
              >
                <span className="col-span-2 md:col-span-1 font-label text-label-mono text-on-dark-muted m-row-n">
                  {job.no}
                </span>
                <span className="col-span-10 md:col-span-5 font-title text-title-lg text-on-surface-dark m-row-t">
                  {job.role}
                </span>
                <span className="col-span-8 md:col-span-4 font-body text-body-sm text-on-dark-muted">{job.detail}</span>
                <div className="col-span-4 md:col-span-2 flex justify-end">
                  <a
                    href="mailto:studio@s2darchitects.in"
                    className="m-ul font-label text-label-mono uppercase text-on-surface-dark"
                  >
                    APPLY ↗
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

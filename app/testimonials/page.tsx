import type { Metadata } from 'next'
import Photo from '@/components/site/Photo'
import { hd, sd, st, step } from '@/lib/motion'

export const metadata: Metadata = {
  title: 'Testimonials & Architects',
  description:
    'Client testimonials and the studio architects of S2D Architects, Hanamkonda, Telangana.',
  openGraph: {
    title: 'Testimonials & Architects — S2D Architects | Hanamkonda',
    description:
      'Client testimonials and the studio architects of S2D Architects, Hanamkonda, Telangana.',
  },
}

const TESTIMONIALS = [
  {
    label: '(001) — THE RESIDENCE',
    quote:
      'S2D Architects gave our home a quiet clarity we didn’t know was possible. Morning light moves through the courtyard exactly as they promised.',
    name: 'Raghavendra & Kavitha Rao',
    role: 'Private Homeowners',
    place: 'Hanamkonda, Telangana',
  },
  {
    label: '(002) — THE COURTYARD HOUSE',
    quote:
      'Their discipline with stone, timber, and natural ventilation kept the house remarkably cool through peak Telangana summers.',
    name: 'Dr. Arvind & Sneha Nambiar',
    role: 'Residential Commission',
    place: 'Warangal, Telangana',
  },
  {
    label: '(003) — THE URBAN SPACE',
    quote:
      'From feasibility and 3D visualization to site execution, every detail was resolved with calm precision and zero wasted gesture.',
    name: 'Vikramaditya Mehta',
    role: 'Managing Partner, Deccan Ventures',
    place: 'Hyderabad, Telangana',
  },
  {
    label: '(006) — THE COMMERCIAL STUDIO',
    quote:
      'Working with S2D felt like collaborating with an editorial atelier. Our workspace feels timeless, grounded, and deeply functional.',
    name: 'Nandini & Harshavardhan Goud',
    role: 'Founders, Kakatiya Craft Collective',
    place: 'Warangal, Telangana',
  },
]

const ARCHITECTS = [
  { no: '01', name: 'Ar. Siddharth Reddy', role: 'Principal Architect & Founder', slot: 'ar-siddharth-reddy' },
  { no: '02', name: 'Ar. Divya Sharma', role: 'Co-Founder & Design Director', slot: 'ar-divya-sharma' },
  { no: '03', name: 'Ar. Karthik Varma', role: 'Senior Project Architect', slot: 'ar-karthik-varma' },
  { no: '04', name: 'Ar. Meera Nair', role: 'Lead Interior Architect', slot: 'ar-meera-nair' },
  { no: '05', name: 'Ar. Pranav Kulkarni', role: 'Architectural Designer & Visualization', slot: 'ar-pranav-kulkarni' },
  { no: '06', name: 'Ar. Ananya Deshmukh', role: 'Junior Architect & Site Coordination', slot: 'ar-ananya-deshmukh' },
]

const PHOTO_HOVER =
  'rounded-none transition-transform duration-image-hover ease-image-hover group-hover:scale-105'

export default function TestimonialsPage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-section bg-surface pt-gutter-2xl pb-section-md">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end">
            <div className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
              <span
                className="font-label text-label-mono uppercase text-on-surface-muted hero-anim hero-rise"
                style={hd(60)}
              >
                01 — VOICES &amp; ARCHITECTS
              </span>
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
                <span className="m-mask">
                  <span className="m-mask-in hero-anim hero-mask" style={hd(150)}>
                    Words shaped
                  </span>
                </span>
                <span className="m-mask">
                  <span
                    className="m-mask-in hero-anim hero-mask font-serif text-serif-xl-mobile md:text-serif-xl italic font-normal"
                    style={hd(280)}
                  >
                    by Experience.
                  </span>
                </span>
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4 pb-gutter-sm">
              <p
                className="font-body text-body-lg text-on-surface-muted text-pretty hero-anim hero-rise"
                style={hd(470)}
              >
                Reflections from our clients and the studio architects who guide every commission from concept to built
                form.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS */}
      <section className="bg-surface-elevated py-section-sm md:py-section-lg border-y border-outline/60">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div
            className="flex items-end justify-between border-b border-outline pb-gutter-lg mb-section-sm"
            data-reveal="rule"
          >
            <div>
              <span
                className="font-label text-label-mono uppercase text-on-surface-muted block mb-gutter-sm"
                data-reveal="up"
              >
                02 — CLIENT TESTIMONIALS
              </span>
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-elevated"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">Testimonials</span>
                </span>
              </h2>
            </div>
            <span
              className="font-label text-label-mono uppercase text-on-surface-muted"
              data-reveal="up"
              style={sd(200)}
            >
              HANAMKONDA &amp; BEYOND
            </span>
          </div>

          <div className="grid grid-cols-12 gap-x-gutter-2xl gap-y-section-sm" style={step(110)}>
            {TESTIMONIALS.map((item, i) => (
              <article
                key={item.label}
                className="col-span-12 md:col-span-6 border-t border-outline pt-gutter-xl flex flex-col justify-between gap-gutter-xl m-quote"
                data-reveal="up rule"
                data-edge="top"
                style={st(i % 2)}
              >
                <div className="flex flex-col gap-gutter-md">
                  <span
                    className="font-label text-label-mono uppercase text-on-surface-muted"
                    data-reveal="up"
                    style={sd(140)}
                  >
                    {item.label}
                  </span>
                  <blockquote
                    className="font-headline text-headline-md text-on-surface-elevated text-pretty outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(200)}
                  >
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <div
                  className="flex items-baseline justify-between border-t border-outline/60 pt-gutter-md"
                  data-reveal="up"
                  style={sd(280)}
                >
                  <div>
                    <p className="font-body text-body-md text-on-surface-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      {item.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      {item.role}
                    </p>
                  </div>
                  <span className="font-label text-label-mono uppercase text-on-surface-muted outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    {item.place}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE ARCHITECTS ROSTER */}
      <section className="bg-surface-dark text-on-surface-dark py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-section-sm">
            <div className="col-span-12 md:col-span-7">
              <span
                className="font-label text-label-mono uppercase text-on-dark-muted block mb-gutter-md"
                data-reveal="up"
              >
                03 — THE ARCHITECTS
              </span>
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">Our Architects</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="font-body text-body-md text-on-dark-muted max-w-prose" data-reveal="up" style={sd(140)}>
                Every architect in the S2D studio—each name and designation editable directly in place.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-x-gutter-xl gap-y-section-sm" style={step(80)}>
            {ARCHITECTS.map((person, i) => (
              <article
                key={person.slot}
                className="col-span-12 md:col-span-4 group m-card"
                data-reveal="up"
                style={st(i % 3)}
              >
                <Photo
                  slot={person.slot}
                  alt={person.name}
                  wrapClassName="overflow-hidden rounded-none bg-surface-obsidian mb-gutter-md"
                  className={`w-full aspect-[3/4] ${PHOTO_HOVER}`}
                />
                <div className="border-t border-outline-dark pt-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-mono text-on-dark-muted m-idx">{person.no}</span>
                    <h3
                      className="font-title text-title-lg text-on-surface-dark outline-none focus-visible:ring-2 focus-visible:ring-on-surface-dark"
                      data-reveal="up"
                      style={sd(160)}
                    >
                      {person.name}
                    </h3>
                  </div>
                  <p
                    className="font-label text-label-mono uppercase text-on-dark-muted outline-none focus-visible:ring-2 focus-visible:ring-on-surface-dark"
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
    </>
  )
}

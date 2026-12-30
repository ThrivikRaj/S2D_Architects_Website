import type { Metadata } from 'next'
import Photo from '@/components/site/Photo'
import { hd, sd, st, step } from '@/lib/motion'

export const metadata: Metadata = {
  title: 'S2D Architects — Architecture & Interior Design Studio | Hanamkonda',
  description:
    'S2D Architects is an architecture and interior design studio in Hanamkonda, Telangana, creating thoughtful spaces through design, creativity and technical precision.',
  openGraph: {
    title: 'S2D Architects — Architecture & Interior Design Studio | Hanamkonda',
    description:
      'S2D Architects is an architecture and interior design studio in Hanamkonda, Telangana, creating thoughtful spaces through design, creativity and technical precision.',
  },
}

const WORKS = [
  {
    no: '(001)',
    title: 'The Residence',
    meta: 'Residential — Hanamkonda, Telangana',
    slot: 'minimalist-white-plaster-residence-with-recessed-geometric-w',
    alt: 'Minimalist white plaster residence with recessed geometric window',
    wrap: 'col-span-12 md:col-span-5',
    aspect: 'aspect-[16/10]',
  },
  {
    no: '(002)',
    title: 'The Courtyard House',
    meta: 'Residential — Warangal, Telangana',
    slot: 'cantilevered-grey-basalt-stone-architectural-volume-over-sha',
    alt: 'Cantilevered grey basalt stone architectural volume over shaded courtyard',
    wrap: 'col-span-12 md:col-span-4 md:pt-gutter-2xl',
    aspect: 'aspect-square',
  },
  {
    no: '(003)',
    title: 'The Urban Space',
    meta: 'Commercial — Hyderabad, Telangana',
    slot: 'warm-sandstone-monolith-with-deep-recessed-geometric-portal',
    alt: 'Warm sandstone monolith with deep recessed geometric portal',
    wrap: 'col-span-12 md:col-span-3',
    aspect: 'aspect-[4/5]',
  },
  {
    no: '(004)',
    title: 'The Stone Residence',
    meta: 'Residential — Kazipet, Telangana',
    slot: 'board-formed-concrete-architectural-corner-overhang-with-dee',
    alt: 'Board-formed concrete architectural corner overhang with deep shadow',
    wrap: 'col-span-12 md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
  {
    no: '(005)',
    title: 'The Contemporary Villa',
    meta: 'Residential — Hanamkonda, Telangana',
    slot: 'contemporary-villa-with-horizontal-concrete-roof-plane-and-s',
    alt: 'Contemporary villa with horizontal concrete roof plane and sunlit limestone wall',
    wrap: 'col-span-12 md:col-span-4 md:pt-gutter-xl',
    aspect: 'aspect-[16/9]',
  },
  {
    no: '(006)',
    title: 'The Commercial Studio',
    meta: 'Interior — Warangal, Telangana',
    slot: 'contemporary-commercial-studio-facade-in-warm-limestone-and-',
    alt: 'Contemporary commercial studio facade in warm limestone and dark bronze louvers',
    wrap: 'col-span-12 md:col-span-4',
    aspect: 'aspect-[4/3]',
  },
]

const EXPERTISE = [
  {
    no: '01',
    title: 'Architecture',
    copy: 'Climate-responsive residential, commercial, and institutional architecture grounded in proportion and natural light.',
  },
  {
    no: '02',
    title: 'Interior Design',
    copy: 'Tactile interior environments composed with natural stone, timber joinery, and quiet atmospheric restraint.',
  },
  {
    no: '03',
    title: 'Planning & Visualization',
    copy: 'Masterplanning, spatial programming, and photorealistic architectural studies that clarify every decision early.',
  },
  {
    no: '04',
    title: 'Construction & Execution',
    copy: 'Rigorous site supervision, contractor coordination, and turnkey execution ensuring built fidelity.',
  },
]

const PROCESS = [
  {
    no: '01',
    title: 'Understanding',
    copy: 'Site orientation, local climate, and deep conversations to uncover how the space must serve its occupants.',
  },
  {
    no: '02',
    title: 'Concept Development',
    copy: 'Translating research into spatial massing, daylight studies, and a tactile material palette.',
  },
  {
    no: '03',
    title: 'Design & Planning',
    copy: 'Comprehensive architectural drawings, structural coordination, and bespoke interior detailing.',
  },
  {
    no: '04',
    title: 'Execution',
    copy: 'Dedicated site stewardship, material sourcing, and precision craftsmanship through handover.',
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

export default function HomePage() {
  return (
    <>
      {/* 02. HERO */}
      <section id="home" className="hero-section bg-surface pt-gutter-2xl pb-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-start">
            {/* Left Editorial Column */}
            <div className="col-span-12 lg:col-span-7 flex flex-col justify-between gap-gutter-lg md:p-gutter-2xl pt-gutter-lg">
              <div className="flex flex-col gap-gutter-xl">
                <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
                  <span className="m-mask">
                    <span className="m-mask-in hero-anim hero-mask" style={hd(140)}>
                      Spaces shaped
                    </span>
                  </span>
                  <span className="m-mask">
                    <span
                      className="m-mask-in hero-anim hero-mask font-serif text-serif-xl-mobile md:text-serif-xl italic font-normal"
                      style={hd(270)}
                    >
                      by Purpose.
                    </span>
                  </span>
                </h1>

                <p
                  className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty hero-anim hero-rise"
                  style={hd(460)}
                >
                  S2D Architects creates thoughtful architectural spaces through design, creativity and technical
                  precision.
                </p>

                <div className="hero-anim hero-rise" style={hd(560)}>
                  <a
                    href="#works"
                    className="m-ul group inline-flex items-center gap-gutter-sm border-b border-primary pb-gutter-xs font-label text-label-mono uppercase text-on-surface transition-colors duration-state-change hover:text-on-surface-muted"
                  >
                    <span>EXPLORE OUR WORK</span>
                    <span
                      className="material-symbols-outlined text-body-md transition-transform duration-state-change group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>

              {/* Secondary Asymmetric Image & Metadata */}
              <div className="hero-secondary grid grid-cols-12 gap-gutter-lg items-end pt-gutter-xl">
                <div
                  className="hero-secondary-media ken-burns col-span-7 overflow-hidden rounded-none bg-warm-stone/20 hero-anim hero-clip"
                  style={hd(520)}
                >
                  <div
                    className="photo-placeholder w-full aspect-[4/3] rounded-none transition-transform duration-image-hover ease-image-hover hover:scale-105"
                    data-photo-slot="minimalist-limestone-staircase-and-teakwood-louvers-casting-"
                  >
                    <img
                      className="photo-img"
                      src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=88"
                      alt="Minimalist limestone staircase and teakwood louvers casting soft shadows"
                      loading="eager"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </div>
                <div
                  className="hero-secondary-meta col-span-5 flex flex-col gap-gutter-xs border-t border-outline pt-gutter-md hero-anim hero-rise"
                  style={hd(700)}
                >
                  <span className="font-label text-label-mono uppercase text-on-surface">S2D STUDIO</span>
                  <span className="font-body text-body-sm text-on-surface-muted">Hanamkonda, Telangana</span>
                  <span className="font-label text-label-mono uppercase text-on-surface-muted">18°00&apos;N 79°33&apos;E</span>
                </div>
              </div>
            </div>

            {/* Right Hero Photograph */}
            <div className="hero-main-media col-span-12 lg:col-span-5">
              <div
                className="ken-burns overflow-hidden rounded-none bg-warm-stone/20 hero-anim hero-clip"
                style={hd(240)}
                data-parallax="0.035"
              >
                <div
                  className="photo-placeholder w-full aspect-[3/4] rounded-none transition-transform duration-image-hover ease-image-hover hover:scale-105"
                  data-photo-slot="minimalist-travertine-and-warm-concrete-villa-exterior-in-go"
                >
                  <img
                    className="photo-img"
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=88"
                    alt="Minimalist travertine and warm concrete villa exterior in golden afternoon sunlight"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                  />
                </div>
              </div>
              <div
                className="mt-gutter-md flex items-center justify-between border-t border-outline pt-gutter-sm hero-anim hero-rise"
                style={hd(740)}
              >
                <span className="font-label text-label-mono uppercase text-on-surface-muted">FEATURED RESIDENCE</span>
                <span className="font-label text-label-mono uppercase text-on-surface-muted">TELANGANA, IN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. ABOUT THE STUDIO */}
      <section id="studio" className="bg-surface-elevated py-section-sm md:py-section-lg border-y border-outline/60">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="flex items-start gap-gutter-sm mb-section-sm">
            <h2
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-elevated"
              data-reveal="mask"
            >
              <span className="m-mask">
                <span className="m-mask-in">About Us</span>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-gutter-xl items-start" style={step(90)}>
            {/* Small Architectural Detail on Left */}
            <div className="col-span-12 md:col-span-3">
              <Photo
                slot="warm-timber-lined-architectural-corridor-with-diffused-dayli"
                alt="Warm timber-lined architectural corridor with diffused daylight"
                wrapClassName="overflow-hidden rounded-none bg-warm-stone/20"
                className={`w-full aspect-[4/3] ${PHOTO_HOVER}`}
                wrapStyle={st(0)}
              />
              <p
                className="font-label text-label-mono uppercase text-on-surface-muted mt-gutter-md"
                data-reveal="up"
                style={sd(200)}
              >
                MATERIALITY &amp; LIGHT
              </p>
            </div>

            {/* Studio Description in Center */}
            <div className="col-span-12 md:col-span-4 md:px-gutter-lg flex flex-col gap-gutter-xl">
              <p className="font-body text-body-lg text-on-surface-elevated text-pretty" data-reveal="up" style={st(1)}>
                At S2D Architects, we approach every project as an opportunity to create meaningful spaces. Through
                research, creativity and technical expertise, we bring architectural ideas into reality.
              </p>
              <p className="font-body text-body-md text-on-surface-muted text-pretty" data-reveal="up" style={st(2)}>
                Rooted in Hanamkonda, our practice balances regional climate intelligence with contemporary spatial
                clarity—shaping private residences, interiors, and cultural environments built to endure.
              </p>
              <div data-reveal="up" style={st(3)}>
                <a
                  href="/contact"
                  data-magnetic
                  className="m-btn inline-flex items-center gap-gutter-md bg-primary text-on-primary px-gutter-xl py-gutter-md rounded-full font-body text-body-sm transition-colors duration-state-change hover:bg-surface-obsidian focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>GET TO KNOW US</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>

            {/* Large Interior Photograph on Right */}
            <div className="col-span-12 md:col-span-5">
              <Photo
                slot="serene-boutique-studio-lounge-with-oak-wall-paneling-and-tra"
                alt="Serene boutique studio lounge with oak wall paneling and travertine table"
                wrapClassName="overflow-hidden rounded-none bg-warm-stone/20"
                className={`w-full aspect-[3/4] ${PHOTO_HOVER}`}
                wrapStyle={st(2)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 04. SELECTED WORKS */}
      <section id="works" className="bg-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-gutter-2xl">
            <div className="col-span-12 md:col-span-7">
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">Works</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p
                className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty"
                data-reveal="up"
                style={sd(140)}
              >
                Each project reflects our commitment to purposeful design, material exploration and timeless
                architecture.
              </p>
            </div>
          </div>

          <div
            className="flex items-center justify-between border-y border-outline py-gutter-sm mb-gutter-2xl"
            data-reveal="rule"
          >
            <span className="font-label text-label-mono uppercase text-on-surface-muted">SELECTED PROJECTS</span>
            <span className="material-symbols-outlined text-body-md text-on-surface-muted" aria-hidden="true">
              north_east
            </span>
          </div>

          <div className="grid grid-cols-12 gap-x-gutter-xl gap-y-section-sm items-start" style={step(90)}>
            {WORKS.map((work, i) => (
              <article key={work.no} className={`m-card ${work.wrap}`} data-reveal="up" style={st(i % 3)}>
                <a href="/contact" className="group block rounded-none">
                  <Photo
                    slot={work.slot}
                    alt={work.alt}
                    wrapClassName="overflow-hidden rounded-none bg-warm-stone/20 mb-gutter-md"
                    className={`w-full ${work.aspect} ${PHOTO_HOVER}`}
                  />
                  <header
                    className="flex items-center gap-gutter-sm border-t border-outline/60 pt-gutter-sm"
                    data-reveal="up"
                    style={sd(160)}
                  >
                    <span className="font-label text-label-mono text-on-surface-muted m-idx">{work.no}</span>
                    <h3 className="font-body text-body-lg text-on-surface outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      {work.title}
                    </h3>
                  </header>
                  <p
                    className="font-body text-body-sm text-on-surface-muted mt-gutter-xs outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    data-reveal="up"
                    style={sd(230)}
                  >
                    {work.meta}
                  </p>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05. EXPERTISE */}
      <section id="expertise" className="bg-surface-dark text-on-surface-dark py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-section-sm">
            <div className="col-span-12 md:col-span-7">
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">What We Do</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="font-body text-body-md text-on-dark-muted max-w-prose" data-reveal="up" style={sd(140)}>
                Four integrated disciplines guiding every commission from initial site study to final built form.
              </p>
            </div>
          </div>

          <ul className="divide-y divide-outline-dark border-y border-outline-dark">
            {EXPERTISE.map((item, i) => (
              <li
                key={item.no}
                className="m-row group py-gutter-2xl grid grid-cols-12 gap-gutter-lg items-center"
                data-reveal="up"
                style={st(i)}
              >
                <div className="col-span-2 md:col-span-1">
                  <span className="font-label text-label-mono text-on-dark-muted m-row-n">{item.no}</span>
                </div>
                <div className="col-span-10 md:col-span-5">
                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-dark m-row-t">
                    {item.title}
                  </h3>
                </div>
                <div className="col-span-10 md:col-span-5">
                  <p className="font-body text-body-md text-on-dark-muted">{item.copy}</p>
                </div>
                <div className="col-span-2 md:col-span-1 flex justify-end">
                  <a
                    href="/contact"
                    aria-label={`Inquire about ${item.title}`}
                    className="text-on-surface-dark transition-transform duration-state-change group-hover:translate-x-1"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06. DESIGN PROCESS */}
      <section id="process" className="bg-surface py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="mb-section-sm">
            <h2
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
              data-reveal="mask"
            >
              <span className="m-mask">
                <span className="m-mask-in">
                  From Vision{' '}
                  <span className="font-serif text-serif-xl-mobile md:text-serif-xl italic font-normal">
                    to Reality.
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-12 gap-gutter-xl">
            {PROCESS.map((item, i) => (
              <div
                key={item.no}
                className="col-span-12 md:col-span-3 border-t border-outline pt-gutter-lg flex flex-col gap-gutter-md"
                data-reveal="up rule"
                data-edge="top"
                style={st(i)}
              >
                <span className="font-label text-label-mono text-on-surface-muted">{item.no}</span>
                <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06B. OUR ARCHITECTS */}
      <section id="architects" className="bg-surface-elevated py-section-sm md:py-section-lg border-t border-outline/60">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div className="grid grid-cols-12 gap-gutter-xl items-end mb-section-sm">
            <div className="col-span-12 md:col-span-7">
              <h2
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-elevated"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">Our Architects</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 md:col-span-5">
              <p className="font-body text-body-md text-on-surface-muted max-w-prose" data-reveal="up" style={sd(140)}>
                Every architect in the S2D studio—guiding each commission from concept to built reality.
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
                  wrapClassName="overflow-hidden rounded-none bg-warm-stone/20 mb-gutter-md"
                  className={`w-full aspect-[3/4] ${PHOTO_HOVER}`}
                />
                <div className="border-t border-outline pt-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-mono text-on-surface-muted m-idx">{person.no}</span>
                    <h3
                      className="font-title text-title-lg text-on-surface-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      data-reveal="up"
                      style={sd(160)}
                    >
                      {person.name}
                    </h3>
                  </div>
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

      {/* 07. CONTACT (Floating Ivory Panel over Deep Charcoal/Black) */}
      <section id="contact" className="bg-surface-obsidian py-section-sm md:py-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <div
            className="bg-surface-elevated text-on-surface-elevated p-gutter-lg md:p-gutter-2xl rounded-none"
            data-reveal="up"
          >
            {/* Top Panel Header */}
            <div className="grid grid-cols-12 gap-gutter-lg items-start pb-gutter-2xl">
              <div className="col-span-4">
                <span className="font-headline text-title-lg text-on-surface-elevated">S2D.</span>
              </div>
              <nav
                aria-label="Panel navigation"
                className="col-span-4 flex flex-col gap-gutter-xs font-body text-body-sm text-on-surface-muted"
              >
                <a href="#studio" className="m-ul self-start hover:text-on-surface-elevated transition-colors duration-state-change">
                  <span>About</span>
                </a>
                <a href="#works" className="m-ul self-start hover:text-on-surface-elevated transition-colors duration-state-change">
                  <span>Projects</span>
                </a>
                <a href="#process" className="m-ul self-start hover:text-on-surface-elevated transition-colors duration-state-change">
                  <span>Process</span>
                </a>
                <a href="/contact" className="m-ul self-start text-on-surface-elevated">
                  <span>Contact</span>
                </a>
              </nav>
              <div className="col-span-4 flex justify-end">
                <a
                  href="mailto:studio@s2darchitects.in"
                  data-magnetic
                  className="m-btn inline-flex items-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm font-label text-label-mono uppercase transition-colors duration-state-change hover:bg-surface-obsidian focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    mail
                  </span>
                  <span>LET&apos;S TALK ↗</span>
                </a>
              </div>
            </div>

            {/* Large S2D. & Headline */}
            <div className="mb-gutter-xl">
              <div
                className="font-display text-display-xl-mobile md:text-display-xl text-on-surface-elevated leading-none mb-gutter-md"
                data-reveal="mask"
              >
                <span className="m-mask">
                  <span className="m-mask-in">S2D.</span>
                </span>
              </div>
              <h2
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-muted"
                data-reveal="up"
                style={sd(140)}
              >
                Let&apos;s create something meaningful.
              </h2>
            </div>

            {/* Asymmetric Photo Left + 2-Column Contact Right */}
            <div className="grid grid-cols-12 gap-gutter-lg md:p-gutter-2xl items-stretch">
              <div className="col-span-12 lg:col-span-6">
                <Photo
                  slot="double-height-minimalist-living-space-with-floor-to-ceiling-"
                  alt="Double-height minimalist living space with floor-to-ceiling sheer linen curtains and travertine floor"
                  wrapClassName="overflow-hidden rounded-none bg-warm-stone/20 h-full"
                  className="w-full aspect-[4/3] rounded-none"
                />
              </div>

              <div className="col-span-12 lg:col-span-6 flex flex-col justify-between gap-gutter-lg md:p-gutter-2xl">
                <div className="grid grid-cols-2 gap-x-gutter-xl gap-y-gutter-2xl" style={step(90)}>
                  <div className="flex flex-col gap-gutter-xs" data-reveal="up" style={st(0)}>
                    <span className="font-label text-label-mono uppercase text-on-surface-muted">Project Inquiries</span>
                    <a
                      href="mailto:studio@s2darchitects.in"
                      className="m-ul self-start font-body text-body-md text-on-surface-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      studio@s2darchitects.in
                    </a>
                  </div>

                  <div className="flex flex-col gap-gutter-xs" data-reveal="up" style={st(1)}>
                    <span className="font-label text-label-mono uppercase text-on-surface-muted">Press &amp; Questions</span>
                    <a
                      href="mailto:hello@s2darchitects.in"
                      className="m-ul self-start font-body text-body-md text-on-surface-elevated outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      hello@s2darchitects.in
                    </a>
                  </div>

                  <div className="flex flex-col gap-gutter-xs" data-reveal="up" style={st(2)}>
                    <span className="font-label text-label-mono uppercase text-on-surface-muted">Telephone</span>
                    <a
                      href="tel:+918702440192"
                      className="m-ul self-start font-body text-body-md text-on-surface-elevated tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      +91 870 244 0192
                    </a>
                  </div>

                  <div className="flex flex-col gap-gutter-xs" data-reveal="up" style={st(3)}>
                    <span className="font-label text-label-mono uppercase text-on-surface-muted">Location</span>
                    <p className="font-body text-body-md text-on-surface-elevated outline-none">
                      Hanamkonda, Telangana 506001, India
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between border-t border-outline pt-gutter-md"
                  data-reveal="rule"
                  data-edge="top"
                >
                  <span className="font-label text-label-mono uppercase text-on-surface-muted">S2D ARCHITECTS</span>
                  <span className="font-label text-label-mono uppercase text-on-surface-muted tabular-nums">
                    HANAMKONDA, IN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

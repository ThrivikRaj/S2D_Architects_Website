import type { Metadata } from 'next'
import ContactForm from '@/components/site/ContactForm'
import { hd, st, step } from '@/lib/motion'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a project with S2D Architects, Hanamkonda. Project enquiries: studio@s2darchitects.in, +91 870 244 0192.',
  openGraph: {
    title: 'Contact — S2D Architects | Hanamkonda',
    description:
      'Start a project with S2D Architects, Hanamkonda. Project enquiries: studio@s2darchitects.in, +91 870 244 0192.',
  },
}

export default function ContactPage() {
  return (
    <>
      <section className="hero-section bg-surface pt-gutter-2xl pb-section-sm md:pb-section-lg">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin">
          <span
            className="font-label text-label-mono uppercase text-on-surface-muted block mb-gutter-md hero-anim hero-rise"
            style={hd(60)}
          >
            01 — CONTACT
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            <span className="m-mask">
              <span className="m-mask-in hero-anim hero-mask" style={hd(150)}>
                Let&rsquo;s create
              </span>
            </span>
            <span className="m-mask">
              <span
                className="m-mask-in hero-anim hero-mask font-serif text-serif-xl-mobile md:text-serif-xl italic font-normal"
                style={hd(280)}
              >
                something meaningful.
              </span>
            </span>
          </h1>
          <p
            className="font-body text-body-lg text-on-surface-muted max-w-prose mt-gutter-xl hero-anim hero-rise"
            style={hd(470)}
          >
            Tell us about your project — a residence, an interior, or a commercial space — and the studio will get back
            to you.
          </p>
        </div>
      </section>

      <section className="bg-surface-elevated py-section-sm md:py-section-lg border-y border-outline/60">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin grid grid-cols-12 gap-gutter-xl">
          <div className="col-span-12 lg:col-span-7">
            <h2
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-elevated mb-gutter-2xl"
              data-reveal="mask"
            >
              <span className="m-mask">
                <span className="m-mask-in">Project Enquiry</span>
              </span>
            </h2>
            <ContactForm />
          </div>

          <aside className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-2xl lg:pl-gutter-2xl" style={step(100)}>
            <div
              className="flex flex-col gap-gutter-xs border-t border-outline pt-gutter-md"
              data-reveal="up rule"
              data-edge="top"
              style={st(0)}
            >
              <span className="font-label text-label-mono uppercase text-on-surface-muted">Project Inquiries</span>
              <a href="mailto:studio@s2darchitects.in" className="m-ul self-start font-body text-body-lg text-on-surface-elevated">
                studio@s2darchitects.in
              </a>
            </div>
            <div
              className="flex flex-col gap-gutter-xs border-t border-outline pt-gutter-md"
              data-reveal="up rule"
              data-edge="top"
              style={st(1)}
            >
              <span className="font-label text-label-mono uppercase text-on-surface-muted">Press &amp; Questions</span>
              <a href="mailto:hello@s2darchitects.in" className="m-ul self-start font-body text-body-lg text-on-surface-elevated">
                hello@s2darchitects.in
              </a>
            </div>
            <div
              className="flex flex-col gap-gutter-xs border-t border-outline pt-gutter-md"
              data-reveal="up rule"
              data-edge="top"
              style={st(2)}
            >
              <span className="font-label text-label-mono uppercase text-on-surface-muted">Telephone / WhatsApp</span>
              <a href="tel:+918702440192" className="m-ul self-start font-body text-body-lg text-on-surface-elevated tabular-nums">
                +91 870 244 0192
              </a>
              <a
                href="https://wa.me/918702440192?text=Hello%20S2D%20Architects%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener"
                className="m-ul self-start font-label text-label-mono uppercase text-on-surface-muted hover:text-on-surface-elevated"
              >
                CHAT ON WHATSAPP ↗
              </a>
            </div>
            <div
              className="flex flex-col gap-gutter-xs border-t border-outline pt-gutter-md"
              data-reveal="up rule"
              data-edge="top"
              style={st(3)}
            >
              <span className="font-label text-label-mono uppercase text-on-surface-muted">Location</span>
              <p className="font-body text-body-lg text-on-surface-elevated">Hanamkonda, Telangana 506001, India</p>
              <span className="font-label text-label-mono uppercase text-on-surface-muted">18°00&apos;N 79°33&apos;E</span>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

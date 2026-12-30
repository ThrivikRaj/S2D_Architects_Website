import { st } from '@/lib/motion'

const FOOTER_NAV = [
  { href: '/', label: 'Home' },
  { href: '/works', label: 'Works' },
  { href: '/team', label: 'Team' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer bg-surface-obsidian text-on-surface-obsidian border-t border-outline-dark">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile md:px-page-margin py-gutter-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs" data-reveal="up" style={st(0)}>
          <span className="font-label text-label-mono uppercase text-on-surface-obsidian">S2D ARCHITECTS</span>
          <span className="font-body text-body-sm text-on-dark-muted">
            Architecture / Interiors / Planning / Execution
          </span>
          <a
            href="mailto:studio@s2darchitects.in"
            className="foot-link font-body text-body-sm text-on-dark-muted hover:text-on-surface-obsidian"
          >
            studio@s2darchitects.in
          </a>
          <a
            href="tel:+918702440192"
            className="foot-link font-body text-body-sm text-on-dark-muted hover:text-on-surface-obsidian tabular-nums"
          >
            +91 870 244 0192
          </a>
        </div>

        <div className="flex flex-col md:items-center gap-gutter-xs" data-reveal="up" style={st(1)}>
          <span className="font-body text-body-sm text-on-dark-muted">Location: Hanamkonda, Telangana, India.</span>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-gutter-md font-body text-body-sm text-on-dark-muted"
          >
            {FOOTER_NAV.map((item) => (
              <a key={item.href} href={item.href} className="foot-link hover:text-on-surface-obsidian">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-gutter-lg" data-reveal="up" style={st(2)}>
          {/* TODO: replace # with the client's real Instagram / LinkedIn profile URLs */}
          <a
            href="#"
            className="foot-link foot-social font-label text-label-mono uppercase text-on-dark-muted hover:text-on-surface-obsidian transition-colors duration-state-change"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
              focusable="false"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
          <a
            href="#"
            className="foot-link foot-social font-label text-label-mono uppercase text-on-dark-muted hover:text-on-surface-obsidian transition-colors duration-state-change"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.06c.53-.95 1.83-1.95 3.77-1.95C21.4 8.69 22 11 22 14.02V21h-4v-6.2c0-1.48-.03-3.38-2.06-3.38-2.06 0-2.37 1.6-2.37 3.27V21h-4V9Z" />
            </svg>
            LinkedIn
          </a>
          <span className="font-label text-label-mono uppercase text-on-dark-muted">© 2026 S2D</span>
        </div>
      </div>
    </footer>
  )
}

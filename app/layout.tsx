import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './site.css'
import './luxury.css'
import Header from '@/components/site/Header'
import Footer from '@/components/site/Footer'
import WhatsAppFloat from '@/components/site/WhatsAppFloat'
import PageTransition from '@/components/site/PageTransition'
import SiteMotion from '@/components/site/SiteMotion'

// Runs before first paint: enables motion styles only when motion is welcome,
// and raises the opening curtain on every full page load.
const BOOT_SCRIPT = `(function(){var d=document.documentElement;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('m-js');d.classList.add('intro')})();`

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23242321'/%3E%3Ctext x='32' y='42' font-family='Georgia,serif' font-size='24' fill='%23F5F2EA' text-anchor='middle'%3ES2D%3C/text%3E%3C/svg%3E"

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ArchitecturalService',
  name: 'S2D Architects',
  description: 'Architecture and interior design studio in Hanamkonda, Telangana.',
  email: 'studio@s2darchitects.in',
  telephone: '+91 870 244 0192',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hanamkonda',
    addressRegion: 'Telangana',
    postalCode: '506001',
    addressCountry: 'IN',
  },
  areaServed: 'Telangana, India',
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Architecture' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Interior Design' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Planning & Visualization' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Construction & Execution' } },
  ],
}

export const metadata: Metadata = {
  title: {
    default: 'S2D Architects — Architecture & Interior Design Studio | Hanamkonda',
    template: '%s — S2D Architects | Hanamkonda',
  },
  description:
    'S2D Architects is an architecture and interior design studio in Hanamkonda, Telangana, creating thoughtful spaces through design, creativity and technical precision.',
  applicationName: 'S2D Architects',
  openGraph: {
    type: 'website',
    siteName: 'S2D Architects',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f5f2ea',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth bg-surface" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=Inter:wght@300;400;500&family=Spline+Sans+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <link rel="icon" href={FAVICON} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="bg-surface text-on-surface antialiased selection:bg-primary selection:text-on-primary">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </div>
        <PageTransition />
        <SiteMotion />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

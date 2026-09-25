import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Geist, Geist_Mono } from 'next/font/google'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gate City Primary Care Center | Quality Healthcare in Greensboro, NC',
  description: 'Compassionate and quality primary care for adolescents and adults in the Greensboro, NC triad community. Board-certified physician with 30+ years experience.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f9fb' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geist.className} antialiased`}>
        {/* Gold Banner with Mission Statement */}
        <div style={{ backgroundColor: '#d4a82f', padding: '12px 16px', textAlign: 'center' }}>
          <p style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600, margin: 0, letterSpacing: '0.5px' }}>
            DEDICATED TO DELIVERING COMPASSIONATE AND QUALITY CARE FOR ADOLESCENTS AND ADULTS IN OUR TRIAD COMMUNITY.
          </p>
        </div>

        {/* Professional Header Banner - the complete banner stays visible at every screen size */}
        <header style={{ width: '100%', overflow: 'hidden', backgroundColor: '#ffffff' }}>
          <img
            src="/header-background.png"
            alt="Gate City Primary Care Center with appointment information"
            style={{ display: 'block', width: '100%' }}
            className="hidden h-auto md:block"
          />
          <div className="flex h-[112px] w-full md:hidden" role="img" aria-label="Gate City Primary Care Center. Call for appointment: 336-579-2455.">
            <div aria-hidden="true" style={{ flex: 1, backgroundImage: "url('/header-background.png')", backgroundRepeat: 'no-repeat', backgroundSize: 'auto 112px', backgroundPosition: 'left center' }} />
            <div aria-hidden="true" style={{ flex: 1, backgroundImage: "url('/header-background.png')", backgroundRepeat: 'no-repeat', backgroundSize: 'auto 112px', backgroundPosition: 'right center' }} />
          </div>
        </header>

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

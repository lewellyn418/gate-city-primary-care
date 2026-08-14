import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Geist, Geist_Mono } from 'next/font/google'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Gate City Primary Care Center | Quality Healthcare in Greensboro, NC',
  description: 'Compassionate and quality primary care for adolescents and adults in the Greensboro, NC triad community. Board-certified physician with 15+ years experience.',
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

        {/* Professional Header Banner */}
        <header style={{ width: '100%', backgroundColor: '#ffffff', overflow: 'hidden' }}>
          <img
            src="/header-background.png"
            alt="Gate City Primary Care Center with appointment information"
            style={{ display: 'block', width: '100%', height: 'auto' }}
            className="hidden md:block"
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', padding: '14px 16px', minHeight: '112px' }} className="md:hidden">
            <img
              src="/gate-city-logo.png"
              alt="Gate City Primary Care Center"
              style={{ width: '58%', maxWidth: '240px', height: 'auto' }}
            />
            <div style={{ flex: '0 1 auto', textAlign: 'right', minWidth: 0 }}>
              <p style={{ margin: 0, color: '#1a1a1a', fontSize: 'clamp(9px, 2.8vw, 13px)', fontWeight: 600, whiteSpace: 'nowrap' }}>CALL FOR APPOINTMENT</p>
              <p style={{ margin: '4px 0 0', color: '#d6193a', fontSize: 'clamp(17px, 5vw, 26px)', lineHeight: 1.1, whiteSpace: 'nowrap' }}>336-579-2455</p>
            </div>
          </div>
        </header>

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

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

        {/* Professional Header with Background - Logo and CTA already in background image */}
        <header style={{ backgroundImage: 'url(/header-background.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', height: '180px' }} className="hidden md:block">
        </header>

        {/* Mobile Header: keeps the full brand and appointment details visible */}
        <header style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '16px', backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', textAlign: 'center' }} className="md:hidden">
          <img src="/gate-city-logo.png" alt="Gate City Primary Care Center" style={{ width: 'min(100%, 280px)', height: 'auto' }} />
          <div>
            <p style={{ margin: 0, color: '#1a1a1a', fontSize: '12px', fontWeight: 600, letterSpacing: '0.5px' }}>CALL FOR APPOINTMENT</p>
            <p style={{ margin: '2px 0 0', color: '#d6193a', fontSize: '24px', lineHeight: 1.2 }}>336-579-2455</p>
          </div>
        </header>

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

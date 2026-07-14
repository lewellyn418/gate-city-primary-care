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

        {/* Header with Logo and Call to Action */}
        <header style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '20px 16px' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Logo Section */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ fontSize: '32px' }}>🏥</div>
              <div>
                <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc143c', margin: 0 }}>GATE CITY</h1>
                <p style={{ fontSize: '12px', color: '#0052a3', margin: '4px 0 0 0', fontWeight: 600 }}>PRIMARY CARE CENTER</p>
              </div>
            </div>

            {/* Call to Action Section */}
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '14px', color: '#1a1a1a', fontWeight: 600, margin: '0 0 8px 0', letterSpacing: '0.5px' }}>CALL FOR APPOINTMENT</p>
              <a href="tel:336-579-2455" style={{ fontSize: '28px', fontWeight: 'bold', color: '#dc143c', textDecoration: 'none' }}>336-579-2455</a>
            </div>
          </div>
        </header>

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

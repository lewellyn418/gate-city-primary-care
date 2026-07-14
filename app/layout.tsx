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

        {/* Professional Header with Background */}
        <header style={{ backgroundImage: 'url(/header-background.png)', backgroundSize: 'cover', backgroundPosition: 'center', padding: '30px 16px', minHeight: '180px', display: 'flex', alignItems: 'center' }}>
          <div style={{ maxWidth: '80rem', margin: '0 auto', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Logo Section */}
            <div>
              <img src="/gate-city-logo.png" alt="Gate City Primary Care Center" style={{ height: '140px', width: 'auto' }} />
            </div>

            {/* Call to Action Section */}
            <div style={{ textAlign: 'right', paddingRight: '40px' }}>
              <p style={{ fontSize: '14px', color: '#1a1a1a', fontWeight: 600, margin: '0 0 8px 0', letterSpacing: '1px' }}>CALL FOR APPOINTMENT</p>
              <a href="tel:336-579-2455" style={{ fontSize: '32px', fontWeight: 'bold', color: '#dc143c', textDecoration: 'none' }}>336-579-2455</a>
            </div>
          </div>
        </header>

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

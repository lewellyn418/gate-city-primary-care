'use client'

import Link from 'next/link'
import { Heart, Phone } from 'lucide-react'

export default function Services() {
  return (
    <div style={{ backgroundColor: '#ffffff' }}>
      {/* Navigation */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: '#17a2a2', borderBottom: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', justifyContent: 'center', alignItems: 'center', height: '80px', gap: '64px' }} className="hidden md:flex">

          
          <div style={{ gap: '48px', alignItems: 'center' }} className="hidden md:flex">
            <Link href="/" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '18px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Home
            </Link>
            <Link href="/about" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '18px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Meet Our Providers
            </Link>
            <Link href="/services" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '18px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Services
            </Link>
            <Link href="/contact" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '18px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Contact
            </Link>
          </div>

          <a href="https://16063.portal.athenahealth.com/" target="_blank" rel="noopener noreferrer" className="hidden md:block" style={{ padding: '10px 24px', backgroundColor: '#ffffff', color: '#17a2a2', borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '15px', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0f0f0'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.1)'; }}>
            Patient Portal
          </a>

        </div>

        {/* Mobile Navigation Links */}
        <div style={{ gap: '8px', padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.2)', backgroundColor: '#17a2a2', flexWrap: 'wrap' }} className="flex md:hidden">
          <Link href="/" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Home
          </Link>
          <Link href="/about" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Meet Our Providers
          </Link>
          <Link href="/services" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Services
          </Link>
          <Link href="/contact" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Contact
          </Link>
          <a href="https://16063.portal.athenahealth.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#17a2a2', backgroundColor: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '14px', padding: '8px 12px', borderRadius: '6px', flex: '1 1 100%', textAlign: 'center' }}>
            Patient Portal
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '64px 16px', backgroundColor: '#f0f4f9', backgroundImage: 'linear-gradient(to bottom right, #e8f1f9, #ffffff)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }} className="md:text-5xl">Our Services</h1>
          <p style={{ fontSize: '18px', color: '#4a5568', maxWidth: '48rem' }}>Comprehensive primary care services designed to meet your healthcare needs.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '64px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginBottom: '64px' }}>
            {[
              {
                title: 'Primary Care',
                description: 'Comprehensive healthcare services for ongoing medical needs.',
                items: ['Annual physical exams', 'Chronic disease management', 'Preventive care', 'Health monitoring'],
                image: '/service-primary-care.png'
              },
              {
                title: 'Acute Care',
                description: 'Treatment for sudden illnesses and injuries.',
                items: ['Illness diagnosis and treatment', 'Minor injury care', 'Diagnostic testing', 'Urgent appointments'],
                image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/96d53fad-e090-41eb-93aa-c979bf13e3eb-gaRjnSPKCnuxkrAWFmQBaSnCvOROKs.png'
              },
              {
                title: 'Preventive Care',
                description: 'Services designed to keep you healthy.',
                items: ['Wellness exams', 'Immunizations', 'Health screenings', 'Lifestyle counseling'],
                image: '/service-preventive-care.png'
              },
              {
                title: 'Chronic Disease Management',
                description: 'Ongoing care for long-term health conditions.',
                items: ['Diabetes management', 'Hypertension control', 'Heart disease care', 'Other conditions'],
                image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a6dab496-0cdc-4102-b140-17d1e30ce73a-l9f3gdJrhYbFckSkicqfPzHqZ1OSFb.png'
              },
              {
                title: 'Patient Education',
                description: 'We believe informed patients make better health decisions.',
                items: ['Disease education', 'Medication guidance', 'Lifestyle support', 'Health resources'],
                image: '/service-patient-education.png'
              },
              {
                title: 'Specialty Referrals',
                description: 'Expert referrals when specialized care is needed.',
                items: ['Cardiology', 'Dermatology', 'Orthopedics', 'Other specialists'],
                image: '/service-specialty-referrals.png'
              }
            ].map((service, idx) => (
              <div key={idx} style={{ backgroundColor: '#ffffff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <img src={service.image} alt={service.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '28px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>{service.title}</h3>
                  <p style={{ color: '#4a5568', marginBottom: '20px', lineHeight: 1.6, fontSize: '14px' }}>{service.description}</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {service.items.map((item, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '10px', color: '#4a5568', fontSize: '14px' }}>
                        <div style={{ width: '6px', height: '6px', backgroundColor: '#17a2a2', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Services with Images */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            {/* D.O.T. Annual Exams Card */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <img src="/dot-exam-service.png" alt="D.O.T. Annual Exams" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>D.O.T. Annual Exams</h3>
                <p style={{ color: '#4a5568', marginBottom: '24px', lineHeight: 1.6 }}>Get Your DOT Examination & Keep On Truckin'! Starting at $180.</p>
              </div>
            </div>

            {/* Telehealth Appointments Card */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7de2c225-56f4-4e7f-88d9-da7e19a69492-3CQJSzYejoVFzNDpRQONGx2U1pPXDp.png" alt="Telehealth appointments" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>Telehealth Appointments</h3>
                <p style={{ color: '#4a5568', marginBottom: '24px', lineHeight: 1.6 }}>We&apos;re offering telehealth appointments for your convenience. HIPAA compliant video conferencing between you and Dr. Bakare, that can be done from the comfort of your home or workplace.</p>
              </div>
            </div>

            {/* Aesthetics Skincare Card */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/49b41641-7446-4c54-9a4d-97a870b8172e-t2GhQnRmX0wvNDST1kET4CsIxPimeM.png" alt="Aesthetics Skincare" style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
              <div style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>Aesthetics Skincare</h3>
                <p style={{ color: '#4a5568', marginBottom: '24px', lineHeight: 1.6 }}>Combining the power of advanced technology with gentle care, we offer a revolutionary approach to skin revitalization, perfect for your scalp, face, and body.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 16px', backgroundColor: '#cfa235' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#ffffff', marginBottom: '24px' }}>Ready to Experience Quality Care?</h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', maxWidth: '42rem', margin: '0 auto 32px' }}>Schedule your appointment today and discover the difference that attentive, compassionate primary care can make.</p>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 32px', backgroundColor: '#ffffff', color: '#17a2a2', borderRadius: '8px', fontWeight: 600, fontSize: '16px', cursor: 'default' }}>
            <Phone style={{ width: '20px', height: '20px' }} />
            (336) 579-2455
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1a1a1a', color: '#ffffff', padding: '48px 16px' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', marginBottom: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', paddingBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {/* Branding */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Heart style={{ width: '24px', height: '24px', color: '#ff0000' }} />
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>Gate City Primary Care Center</h3>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>Quality healthcare for the Triad community.</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px', margin: '0 0 16px 0' }}>Quick Links</h4>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link href="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>
                  Home
                </Link>
                <Link href="/about" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>
                  Meet Our Providers
                </Link>
                <Link href="/services" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>
                  Services
                </Link>
                <Link href="/contact" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '14px' }}>
                  Contact
                </Link>
              </nav>
            </div>

            {/* Contact */}
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px', margin: '0 0 16px 0' }}>Contact</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0 0 8px 0' }}>(336) 579-2455</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0 0 4px 0' }}>3411 W. Wendover Avenue Suite D</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>Greensboro, NC 27407</p>
            </div>

            {/* Hours */}
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px', margin: '0 0 16px 0' }}>Hours</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0 0 8px 0' }}>Mon - Fri: 9:00 AM - 6:00 PM</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: '0 0 8px 0' }}>Closed for Lunch: 1:00 PM - 2:00 PM</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>Sat - Sun: Closed</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ maxWidth: '80rem', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', margin: 0 }}>
            &copy; 2024 Gate City Primary Care Center Center. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

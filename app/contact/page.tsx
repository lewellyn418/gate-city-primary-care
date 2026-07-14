'use client'

import Link from 'next/link'
import { Heart, Phone, MapPin, Clock, Mail } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const fd = new FormData()
      fd.append('name', formData.name)
      fd.append('email', formData.email)
      fd.append('phone', formData.phone)
      fd.append('subject', formData.subject)
      fd.append('message', formData.message)
      fd.append('email_to', 'info@gatecityprimarycarecenter.com')

      const response = await fetch('https://basin.io/api/v1/emails', {
        method: 'POST',
        body: fd,
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 3000)
      } else {
        throw new Error('Failed to send message')
      }
    } catch (err) {
      setError('Failed to send message. Please try again.')
      console.error('Form submission error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ backgroundColor: '#ffffff' }}>
      {/* Navigation */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: '#17a2a2', borderBottom: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70px', gap: '64px' }}>

          
          <div style={{ display: 'flex', gap: '48px', alignItems: 'center' }} className="hidden md:flex">
            <Link href="/" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Home
            </Link>
            <Link href="/about" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Meet Our Staff
            </Link>
            <Link href="/services" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Services
            </Link>
            <Link href="/contact" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
              Contact
            </Link>
          </div>

          <a href="https://16063.portal.athenahealth.com/" target="_blank" rel="noopener noreferrer" style={{ padding: '10px 24px', backgroundColor: '#ffffff', color: '#17a2a2', borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '15px', cursor: 'pointer', transition: 'all 0.3s ease', boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)' }} onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f0f0f0'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)'; }} onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.1)'; }}>
            Patient Portal
          </a>

        </div>

        {/* Mobile Navigation Links */}
        <div style={{ gap: '16px', padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.2)', backgroundColor: '#17a2a2' }} className="flex md:hidden">
          <Link href="/" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Home
          </Link>
          <Link href="/about" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Meet Our Staff
          </Link>
          <Link href="/services" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Services
          </Link>
          <Link href="/contact" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Contact
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '64px 16px', backgroundColor: '#f0f4f9', backgroundImage: 'linear-gradient(to bottom right, #e8f1f9, #ffffff)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }} className="md:text-5xl">Contact Us</h1>
          <p style={{ fontSize: '18px', color: '#4a5568', maxWidth: '48rem' }}>We&apos;re here to answer your questions and schedule your appointment.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section style={{ padding: '64px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '64px' }} className="grid-cols-1 md:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '32px' }}>Get In Touch</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* Phone */}
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', backgroundColor: '#f0f4f9', borderRadius: '8px', flexShrink: 0 }}>
                    <Phone style={{ width: '24px', height: '24px', color: '#0052a3' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '4px' }}>Phone</h3>
                    <span style={{ color: '#000000', fontSize: '16px' }}>(336) 579-2455</span>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', backgroundColor: '#f0f4f9', borderRadius: '8px', flexShrink: 0 }}>
                    <Mail style={{ width: '24px', height: '24px', color: '#0052a3' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '4px' }}>Email</h3>
                    <p style={{ color: '#4a5568', fontSize: '16px' }}>info@gatecityprimarycarecenter.com</p>
                  </div>
                </div>

                {/* Location */}
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', backgroundColor: '#f0f4f9', borderRadius: '8px', flexShrink: 0 }}>
                    <MapPin style={{ width: '24px', height: '24px', color: '#0052a3' }} />
                  </div>
                  <div style={{ width: '100%' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>Location</h3>
                    <p style={{ color: '#4a5568', fontSize: '16px', marginBottom: '8px' }}>Wendover Office Center</p>
                    <p style={{ color: '#4a5568', fontSize: '16px', marginBottom: '16px' }}>3411 W. Wendover Avenue Suite D<br/>Greensboro, NC 27407</p>
                    <img
                      src="/location-map.jpg"
                      alt="Gate City Primary Care Center Center Location Map"
                      style={{ width: '100%', maxWidth: '500px', borderRadius: '8px', border: '2px solid #e2e8f0' }}
                    />
                  </div>
                </div>

                {/* Hours */}
                <div style={{ display: 'flex', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', backgroundColor: '#f0f4f9', borderRadius: '8px', flexShrink: 0 }}>
                    <Clock style={{ width: '24px', height: '24px', color: '#0052a3' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>Hours</h3>
                    <p style={{ color: '#4a5568', fontSize: '14px', marginBottom: '4px' }}>Mon - Fri: 9:00 AM - 6:00 PM</p>
                    <p style={{ color: '#4a5568', fontSize: '14px', marginBottom: '4px' }}>Closed for Lunch: 1:00 PM - 2:00 PM</p>
                    <p style={{ color: '#4a5568', fontSize: '14px' }}>Sat - Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>


            {/* Why Choose Us */}
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '32px' }}>Why Choose Us</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {[
                  { title: 'Expert Care', description: 'Board-certified physician with 15+ years of experience providing quality healthcare.' },
                  { title: 'Patient-Focused', description: 'We prioritize building long-term relationships with our patients and their families.' },
                  { title: 'Comprehensive Services', description: 'From preventive care to acute care services, we handle all your primary care needs.' },
                  { title: 'Convenient Hours', description: 'Extended appointment times and flexible scheduling to fit your busy lifestyle.' },
                  { title: 'Insurance Friendly', description: 'In-network with most major insurance carriers for convenient billing.' },
                  { title: 'Modern Facilities', description: 'State-of-the-art equipment and comfortable environment for your peace of mind.' },
                ].map((item) => (
                  <div key={item.title} style={{ padding: '16px', backgroundColor: '#f0f4f9', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#0052a3', marginBottom: '8px', margin: '0 0 8px 0' }}>{item.title}</h3>
                    <p style={{ color: '#4a5568', fontSize: '14px', margin: 0 }}>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 16px', backgroundColor: '#0052a3' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '40px', fontWeight: 'bold', color: '#ffffff', marginBottom: '16px' }} className="md:text-5xl">Ready to Get Started?</h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', maxWidth: '48rem', margin: '0 auto 32px' }}>Schedule your appointment today or reach out with any questions. We&apos;re here to help you achieve optimal health and wellness.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }} className="sm:flex-row sm:justify-center">
            <a href="tel:(336) 579-2455" style={{ padding: '14px 32px', backgroundColor: '#ffffff', color: '#0052a3', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer', display: 'inline-block' }}>
              Call (336) 579-2455
            </a>
            <a href="https://16063.portal.athenahealth.com/" target="_blank" rel="noopener noreferrer" style={{ padding: '14px 32px', backgroundColor: 'rgba(255,255,255,0.2)', color: '#ffffff', border: '2px solid #ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer', display: 'inline-block' }}>
              Access Patient Portal
            </a>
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
                  Meet Our Staff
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

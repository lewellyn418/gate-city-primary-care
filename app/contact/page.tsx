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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const emailContent = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Subject: ${formData.subject}

Message:
${formData.message}
      `

      // Send to practice email
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '5c90f8b5-0e37-4eb0-99ce-72e0f2ad0d1b',
          from_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: emailContent,
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Failed to send message')
      }

      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 3000)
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
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', backgroundColor: '#0052a3', borderRadius: '8px' }}>
              <Heart style={{ width: '20px', height: '20px', color: '#ffffff' }} />
            </div>
            <span style={{ fontWeight: 'bold', color: '#1a1a1a', fontSize: '18px' }}>Gate City Primary Care Center</span>
          </Link>
          
          <div style={{ gap: '32px' }} className="hidden md:flex">
            <Link href="/" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>
              Home
            </Link>
            <Link href="/about" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>
              About
            </Link>
            <Link href="/services" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>
              Services
            </Link>
            <Link href="/contact" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>
              Contact
            </Link>
          </div>

          <a href="https://16063.portal.athenahealth.com/" target="_blank" rel="noopener noreferrer" style={{ padding: '8px 16px', backgroundColor: '#0052a3', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer' }}>
            Patient Portal
          </a>

        </div>

        {/* Mobile Navigation Links */}
        <div style={{ gap: '16px', padding: '12px 16px', borderTop: '1px solid #e2e8f0' }} className="flex md:hidden">
          <Link href="/" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Home
          </Link>
          <Link href="/about" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            About
          </Link>
          <Link href="/services" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
            Services
          </Link>
          <Link href="/contact" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer', flex: 1, textAlign: 'center' }}>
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
                    <p style={{ color: '#4a5568', fontSize: '14px' }}>Sat - Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '32px' }}>Send us a Message</h2>
              
              {submitted && (
                <div style={{ padding: '16px', backgroundColor: '#d1fae5', border: '1px solid #6ee7b7', borderRadius: '8px', marginBottom: '24px', color: '#065f46' }}>
                  Thank you! We&apos;ll get back to you soon.
                </div>
              )}

              {error && (
                <div style={{ padding: '16px', backgroundColor: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '8px', marginBottom: '24px', color: '#991b1b' }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#1a1a1a', marginBottom: '8px' }}>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', color: '#1a1a1a' }}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#1a1a1a', marginBottom: '8px' }}>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', color: '#1a1a1a' }}
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#1a1a1a', marginBottom: '8px' }}>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', color: '#1a1a1a' }}
                    placeholder="(336) 000-0000"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#1a1a1a', marginBottom: '8px' }}>Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', color: '#1a1a1a' }}
                  >
                    <option value="">Select a subject</option>
                    <option value="appointment">Schedule an Appointment</option>
                    <option value="question">General Question</option>
                    <option value="insurance">Insurance Question</option>
                    <option value="medical">Medical Question</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#1a1a1a', marginBottom: '8px' }}>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    style={{ width: '100%', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: '16px', boxSizing: 'border-box', color: '#1a1a1a', fontFamily: 'inherit' }}
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{ padding: '12px 32px', backgroundColor: loading ? '#cccccc' : '#0052a3', color: '#ffffff', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '16px', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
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
                  About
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

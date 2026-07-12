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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="hidden sm:inline font-bold text-foreground text-lg">Gate City Primary Care</span>
              <span className="sm:hidden font-bold text-foreground">GCPC</span>
            </Link>
            
            <div className="hidden md:flex gap-8">
              <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium">
                About
              </Link>
              <Link href="/services" className="text-foreground hover:text-primary transition-colors font-medium">
                Services
              </Link>
              <Link href="/contact" className="text-foreground text-primary font-medium">
                Contact
              </Link>
            </div>

            <a href="tel:336-579-2455" className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
              <Phone className="w-4 h-4" />
              <span>(336) 579-2455</span>
            </a>

            <a href="tel:336-579-2455" className="sm:hidden px-3 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50 to-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground">We&apos;re here to help. Get in touch with us today.</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Phone,
                title: 'Call Us',
                details: '(336) 579-2455',
                subtext: 'Mon-Fri: 8:00 AM - 5:00 PM',
              },
              {
                icon: MapPin,
                title: 'Visit Us',
                details: 'Greensboro, NC',
                subtext: 'Easily accessible from the Triad',
              },
              {
                icon: Clock,
                title: 'Hours',
                details: 'Monday - Friday',
                subtext: '8:00 AM - 5:00 PM',
              },
            ].map((contact, idx) => {
              const Icon = contact.icon
              return (
                <div key={idx} className="bg-secondary rounded-lg p-8 border border-border text-center hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{contact.title}</h3>
                  <p className="text-lg font-semibold text-primary mb-2">{contact.details}</p>
                  <p className="text-muted-foreground text-sm">{contact.subtext}</p>
                </div>
              )
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                    placeholder="(336) 555-0000"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="appointment">Schedule an Appointment</option>
                    <option value="question">General Question</option>
                    <option value="insurance">Insurance Question</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white resize-none"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold"
                >
                  Send Message
                </button>

                {submitted && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-semibold">Thank you for your message! We&apos;ll be in touch soon.</p>
                  </div>
                )}
              </form>
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Get in Touch</h3>
                <p className="text-muted-foreground mb-6">
                  Have questions or need to schedule an appointment? We&apos;d love to hear from you. Contact us using any of the methods below, and we&apos;ll get back to you as soon as possible.
                </p>
              </div>

              <div className="bg-secondary rounded-lg p-8 border border-border space-y-6">
                <div>
                  <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-primary" />
                    Phone
                  </h4>
                  <a href="tel:336-579-2455" className="text-primary hover:text-primary/80 font-semibold">
                    (336) 579-2455
                  </a>
                  <p className="text-muted-foreground text-sm mt-2">Available during office hours</p>
                </div>

                <div className="border-t border-border pt-6">
                  <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Office Hours
                  </h4>
                  <div className="space-y-2 text-muted-foreground text-sm">
                    <p><strong>Monday - Friday:</strong> 8:00 AM - 5:00 PM</p>
                    <p><strong>Saturday:</strong> By Appointment</p>
                    <p><strong>Sunday:</strong> Closed</p>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h4 className="font-bold text-foreground mb-2 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Location
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    Greensboro, NC<br />
                    Serving the Greater Triad Community
                  </p>
                </div>
              </div>

              <div className="bg-primary rounded-lg p-8 text-white">
                <h4 className="font-bold mb-3">Scheduling Appointments</h4>
                <p className="mb-4 text-blue-100">
                  Call us to schedule your appointment. We strive to accommodate your schedule and get you in as quickly as possible.
                </p>
                <a
                  href="tel:336-579-2455"
                  className="inline-flex items-center gap-2 px-6 py-2 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                Gate City Primary Care
              </h4>
              <p className="text-gray-300 text-sm">Quality healthcare for the Triad community.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <nav className="space-y-2">
                <Link href="/" className="block text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
                <Link href="/about" className="block text-gray-300 hover:text-white transition-colors">
                  About
                </Link>
                <Link href="/services" className="block text-gray-300 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="/contact" className="block text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </nav>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <a href="tel:336-579-2455" className="block text-gray-300 hover:text-white transition-colors mb-2">
                (336) 579-2455
              </a>
              <p className="text-gray-300 text-sm">Greensboro, NC</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Hours</h4>
              <p className="text-gray-300 text-sm mb-2">Mon - Fri: 8:00 AM - 5:00 PM</p>
              <p className="text-gray-300 text-sm mb-2">Sat: By Appointment</p>
              <p className="text-gray-300 text-sm">Sun: Closed</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-300 text-sm text-center">
              &copy; 2024 Gate City Primary Care Center. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

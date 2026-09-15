'use client'

import Link from 'next/link'
import { Phone, MapPin, Award, Users, Heart } from 'lucide-react'

export default function Page() {
  return (
    <div style={{ backgroundColor: '#ffffff' }}>
      {/* Navigation */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: '#17a2a2', borderBottom: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem', justifyContent: 'center', alignItems: 'center', height: '80px', gap: '64px' }} className="hidden md:flex">

          
          <div style={{ gap: '48px', alignItems: 'center' }} className="hidden md:flex">
            <Link href="/" style={{ color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '18px', cursor: 'pointer', transition: 'color 0.3s ease', position: 'relative' }} onMouseEnter={(e) => e.currentTarget.style.color = '#e0f7f6'} onMouseLeave={(e) => e.currentTarget.style.color = '#ffffff'}>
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

      {/* Community Section */}
      <section style={{ padding: '0', backgroundColor: '#ffffff', overflow: 'hidden' }}>
        <img src="/community-group.png" alt="Our diverse community" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }} />
      </section>

      {/* Hero Section */}
      <section style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#f0f4f9', padding: '80px 16px', backgroundImage: 'linear-gradient(to bottom right, #e8f1f9, #ffffff)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gap: '48px', alignItems: 'center' }} className="grid-cols-1 md:grid-cols-2">
          <div>
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#1a1a1a', lineHeight: 1.2, marginBottom: '24px' }} className="md:text-5xl">
              Quality Primary Care You Can Trust
            </h1>
            <p style={{ fontSize: '18px', color: '#4a5568', marginBottom: '32px', lineHeight: 1.6 }}>
              Dedicated to delivering compassionate and quality care for adolescents and adults in our Greensboro, NC community. Dr. M.B. Bakare brings over 30 years of medical experience and genuine care.
            </p>

          </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', borderRadius: '16px', minHeight: '300px', overflow: 'hidden' }} className="sm:min-h-[500px]">
              <img
                src="/doctor.jpg"
                alt="Dr. M.B. Bakare"
                style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px' }}
              />
            </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '48px 16px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <Award style={{ width: '48px', height: '48px', color: '#17a2a2' }} />
            </div>
            <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>30+</h3>
            <p style={{ color: '#4a5568' }}>Years of Experience</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <Users style={{ width: '48px', height: '48px', color: '#17a2a2' }} />
            </div>
            <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>5000+</h3>
            <p style={{ color: '#4a5568' }}>Patients Served</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <Heart style={{ width: '48px', height: '48px', color: '#17a2a2' }} />
            </div>
            <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>100%</h3>
            <p style={{ color: '#4a5568' }}>Patient Satisfaction</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{ padding: '80px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '40px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px', textAlign: 'center' }} className="md:text-5xl">About Our Practice</h2>
          <p style={{ textAlign: 'center', color: '#666666', marginBottom: '64px', fontSize: '18px' }}>Dedicated to providing compassionate, quality healthcare to the Triad community</p>
          
          <div style={{ display: 'grid', gap: '48px' }} className="grid-cols-1 md:grid-cols-2">
            {/* Mission Card */}
            <div style={{ backgroundColor: '#f0f5ff', borderRadius: '16px', padding: '40px', border: '2px solid #e0ebff' }}>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '20px' }}>Our Mission</h3>
              <p style={{ color: '#555555', lineHeight: 1.8, fontSize: '16px', margin: 0 }}>
                We are committed to providing comprehensive, compassionate, and quality healthcare to our patients. Our goal is to build long-term relationships with our patients and help them achieve optimal health and wellness through evidence-based medicine and personalized care.
              </p>
            </div>

            {/* Why Choose Us Card */}
            <div style={{ backgroundColor: '#f8fafc', borderRadius: '16px', padding: '40px', border: '2px solid #e2e8f0' }}>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '28px' }}>Why Choose Us?</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  { icon: '✓', text: 'Board-certified physician' },
                  { icon: '✓', text: 'Comprehensive care' },
                  { icon: '✓', text: 'Personalized treatment plans' },
                  { icon: '✓', text: 'In-network with most insurers' },
                  { icon: '✓', text: 'Extended appointment times' }
                ].map((item) => (
                  <li key={item.text} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
                    <div style={{ width: '28px', height: '28px', backgroundColor: '#17a2a2', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', fontWeight: 'bold', fontSize: '16px', flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <span style={{ color: '#333333', fontSize: '16px', fontWeight: 500, paddingTop: '4px' }}>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section style={{ padding: '64px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '48px', textAlign: 'center' }} className="md:text-4xl">Our Services</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
            {[
              {
                title: 'Primary Care',
                description: 'Comprehensive healthcare services including physical exams, preventive care, and chronic disease management.',
              },
              {
                title: 'Acute Care',
                description: 'Treatment for illnesses and injuries, including diagnostic testing and urgent care services.',
              },
              {
                title: 'Preventive Care',
                description: 'Wellness exams, vaccinations, screening tests, and health education to keep you healthy.',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                style={{ backgroundColor: '#f8fafc', borderRadius: '8px', padding: '32px', border: '1px solid #e2e8f0' }}
              >
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>{service.title}</h3>
                <p style={{ color: '#4a5568', marginBottom: '24px' }}>{service.description}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/services" style={{ display: 'inline-block', padding: '12px 32px', backgroundColor: '#17a2a2', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section style={{ padding: '64px 16px', backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '48px', textAlign: 'center' }} className="md:text-4xl">Insurance Accepted</h2>
          <p style={{ textAlign: 'center', color: '#4a5568', marginBottom: '32px', maxWidth: '42rem', margin: '0 auto 32px' }}>
            We are in-network with most major insurance providers. If you do not see your insurance listed below, please don&apos;t hesitate to contact our office.
          </p>
          <div style={{ display: 'grid', gap: '12px' }} className="grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-6 md:gap-6">
            {[
              { name: 'Blue Cross Blue Shield', logo: '/logos/blue-cross.png' },
              { name: 'United Healthcare', logo: '/logos/united-healthcare.png' },
              { name: 'Aetna', logo: '/logos/aetna.png' },
              { name: 'Cigna', logo: '/logos/cigna.png' },
              { name: 'Medicare', logo: '/logos/medicare.png' },
              { name: 'Medicaid', logo: '/logos/medicaid.png' },
            ].map((insurance) => (
              <div key={insurance.name} style={{ backgroundColor: '#ffffff', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }} className="p-4 sm:p-4 md:p-8 min-h-[160px] sm:min-h-[160px] md:min-h-[220px]">
                <img src={insurance.logo} alt={insurance.name} style={{ objectFit: 'contain' }} className="h-[70px] mb-2 sm:h-[60px] sm:mb-2 md:h-[110px] md:mb-4" />
                <p style={{ fontWeight: 600, color: '#1a1a1a' }} className="text-xs sm:text-xs md:text-lg leading-tight">{insurance.name}</p>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px' }}>
            <div style={{ width: 'min(100%, 280px)', minHeight: '160px', padding: '24px', backgroundColor: '#ffffff', borderRadius: '10px', textAlign: 'center', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/claritev-multiplan-logo-1sDRll2HCOteDzOsmnVjG5hFVK8p9r.webp" alt="Claritev MultiPlan" style={{ width: '180px', height: '90px', objectFit: 'contain', marginBottom: '12px' }} />
              <p style={{ fontWeight: 600, color: '#1a1a1a', margin: 0 }}>Claritev MultiPlan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Hours Section */}
      <section style={{ padding: '64px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '32px' }} className="md:text-3xl">Practice Hours</h2>
          
          {/* Hours Table */}
          <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <p style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '16px' }}>Monday - Friday</p>
              <p style={{ fontWeight: 500, color: '#17a2a2', fontSize: '16px' }}>9:00 AM - 6:00 PM</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <p style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '16px' }}>Closed for Lunch</p>
              <p style={{ fontWeight: 500, color: '#17a2a2', fontSize: '16px' }}>1:00 PM - 2:00 PM</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '16px' }}>Saturday - Sunday</p>
              <p style={{ fontWeight: 500, color: '#17a2a2', fontSize: '16px' }}>Closed</p>
            </div>
          </div>

          {/* Location Card */}
          <div style={{ backgroundColor: '#17a2a2', borderRadius: '12px', padding: '32px', color: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
              <MapPin style={{ width: '24px', height: '24px', flexShrink: 0 }} />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Location</h3>
            </div>
            <p style={{ margin: '0 0 8px 36px', fontSize: '16px', fontWeight: 500 }}>Wendover Office Center</p>
            <p style={{ margin: '0 0 4px 36px', fontSize: '16px' }}>3411 W. Wendover Avenue Suite D</p>
            <p style={{ margin: '0 0 16px 36px', fontSize: '16px' }}>Greensboro, NC 27407</p>
            <a href="https://www.google.com/maps/dir//Gate+City+Primary+Care+Center,+3411+W+Wendover+Ave+D,+Greensboro,+NC+27407/@35.8741537,-79.9528444,3654m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x88531bb009e1c5b1:0x1eef0e034f6135da!2m2!1d-79.8622704!2d36.0603741?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '36px', color: '#ffffff', textDecoration: 'underline', fontWeight: 500, fontSize: '16px' }}>
              Click Here for Directions →
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 16px', backgroundColor: '#cfa235', textAlign: 'center' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '40px', fontWeight: 'bold', color: '#ffffff', marginBottom: '24px' }} className="md:text-5xl">
            Ready to Experience Quality Care?
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '48px', maxWidth: '48rem', margin: '0 auto 48px' }}>
            Schedule your appointment today and discover the difference that attentive, compassionate primary care can make.
          </p>
          <div
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 32px', backgroundColor: '#ffffff', color: '#17a2a2', borderRadius: '24px', fontWeight: 600, fontSize: '16px', cursor: 'default' }}
          >
            <Phone style={{ width: '20px', height: '20px' }} />
            (336) 579-2455
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1a1a1a', color: '#ffffff', padding: '48px 16px' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '32px' }}>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Heart style={{ width: '20px', height: '20px', color: '#17a2a2' }} />
                Gate City Primary Care
              </h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Quality healthcare for the Triad community.</p>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px' }}>Quick Links</h4>
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link href="/" style={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', cursor: 'pointer' }}>
                  Home
                </Link>
                <Link href="/about" style={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', cursor: 'pointer' }}>
                  Meet Our Providers
                </Link>
                <Link href="/services" style={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', cursor: 'pointer' }}>
                  Services
                </Link>
                <Link href="/contact" style={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', cursor: 'pointer' }}>
                  Contact
                </Link>
              </nav>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px' }}>Contact</h4>
              <span style={{ display: 'block', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
                (336) 579-2455
              </span>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>3411 W. Wendover Avenue Suite D</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Greensboro, NC 27407</p>
            </div>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px' }}>Hours</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '8px' }}>Mon - Fri: 9:00 AM - 6:00 PM</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '8px' }}>Closed for Lunch: 1:00 PM - 2:00 PM</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>Sat - Sun: Closed</p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '32px' }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', textAlign: 'center' }}>
              &copy; 2024 Gate City Primary Care Center. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

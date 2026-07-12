import Link from 'next/link'
import { Phone, MapPin, Award, Users, Heart } from 'lucide-react'

export default function Page() {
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

      {/* Hero Section */}
      <section style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#f0f4f9', padding: '80px 16px', backgroundImage: 'linear-gradient(to bottom right, #e8f1f9, #ffffff)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', display: 'grid', gap: '48px', alignItems: 'center' }} className="grid-cols-1 md:grid-cols-2">
          <div>
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#1a1a1a', lineHeight: 1.2, marginBottom: '24px' }} className="md:text-5xl">
              Quality Primary Care You Can Trust
            </h1>
            <p style={{ fontSize: '18px', color: '#4a5568', marginBottom: '32px', lineHeight: 1.6 }}>
              Dedicated to delivering compassionate and quality care for adolescents and adults in our Greensboro, NC community. Dr. M.B. Bakare brings over 15 years of medical experience and genuine care.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="sm:flex-row">
              <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 24px', backgroundColor: '#0052a3', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer' }}>
                Contact Us
              </Link>
            </div>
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
              <Award style={{ width: '48px', height: '48px', color: '#0052a3' }} />
            </div>
            <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>15+</h3>
            <p style={{ color: '#4a5568' }}>Years of Experience</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <Users style={{ width: '48px', height: '48px', color: '#0052a3' }} />
            </div>
            <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>5000+</h3>
            <p style={{ color: '#4a5568' }}>Patients Served</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <Heart style={{ width: '48px', height: '48px', color: '#0052a3' }} />
            </div>
            <h3 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>100%</h3>
            <p style={{ color: '#4a5568' }}>Patient Satisfaction</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={{ padding: '64px 16px', backgroundColor: '#f8fafc' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '48px', textAlign: 'center' }} className="md:text-4xl">About Our Practice</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }} className="md:grid-cols-2">
            <div>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }}>Our Mission</h3>
              <p style={{ color: '#4a5568', marginBottom: '24px', lineHeight: 1.6 }}>
                We are committed to providing comprehensive, compassionate, and quality healthcare to our patients. Our goal is to build long-term relationships with our patients and help them achieve optimal health and wellness through evidence-based medicine and personalized care.
              </p>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px', marginTop: '32px' }}>Why Choose Us?</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {['Board-certified physician', 'Comprehensive care', 'Personalized treatment plans', 'In-network with most insurers', 'Extended appointment times'].map((item) => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <div style={{ width: '8px', height: '8px', backgroundColor: '#0052a3', borderRadius: '50%' }}></div>
                    <span style={{ color: '#4a5568' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a1a1a' }}>Practice Hours</h3>
              <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '24px', border: '1px solid #e2e8f0' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                  {[
                    { day: 'Monday - Friday', time: '9:00 AM - 6:00 PM' },
                    { day: 'Saturday - Sunday', time: 'Closed' },
                  ].map((schedule) => (
                    <div key={schedule.day} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid #e2e8f0' }}>
                      <span style={{ fontWeight: 600, color: '#1a1a1a' }}>{schedule.day}</span>
                      <span style={{ color: '#4a5568' }}>{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ backgroundColor: '#0052a3', borderRadius: '8px', padding: '24px', color: '#ffffff' }}>
                <h4 style={{ fontWeight: 'bold', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin style={{ width: '20px', height: '20px' }} />
                  Location
                </h4>
                <p style={{ marginBottom: '8px', fontSize: '14px' }}>Wendover Office Center</p>
                <p style={{ marginBottom: '16px', fontSize: '14px' }}>3411 W. Wendover Avenue Suite D<br/>Greensboro, NC 27407</p>
                <a href="https://www.google.com/maps/dir//Gate+City+Primary+Care+Center,+3411+W+Wendover+Ave+D,+Greensboro,+NC+27407/@35.8741537,-79.9528444,3654m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x88531bb009e1c5b1:0x1eef0e034f6135da!2m2!1d-79.8622704!2d36.0603741?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" style={{ color: '#ffffff', textDecoration: 'underline', cursor: 'pointer' }}>
                  View on Map →
                </a>
              </div>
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
                <Link href="/services" style={{ color: '#0052a3', fontWeight: 600, textDecoration: 'none', cursor: 'pointer' }}>
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/services" style={{ display: 'inline-block', padding: '12px 32px', backgroundColor: '#0052a3', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}>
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
              <p style={{ fontWeight: 500, color: '#0052a3', fontSize: '16px' }}>9:00 AM - 6:00 PM</p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontWeight: 600, color: '#1a1a1a', fontSize: '16px' }}>Saturday - Sunday</p>
              <p style={{ fontWeight: 500, color: '#0052a3', fontSize: '16px' }}>Closed</p>
            </div>
          </div>

          {/* Location Card */}
          <div style={{ backgroundColor: '#0052a3', borderRadius: '12px', padding: '32px', color: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
              <MapPin style={{ width: '24px', height: '24px', flexShrink: 0 }} />
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>Location</h3>
            </div>
            <p style={{ margin: '0 0 8px 36px', fontSize: '16px', fontWeight: 500 }}>Wendover Office Center</p>
            <p style={{ margin: '0 0 4px 36px', fontSize: '16px' }}>3411 W. Wendover Avenue Suite D</p>
            <p style={{ margin: '0 0 16px 36px', fontSize: '16px' }}>Greensboro, NC 27407</p>
            <a href="https://www.google.com/maps/dir//Gate+City+Primary+Care+Center,+3411+W+Wendover+Ave+D,+Greensboro,+NC+27407/@35.8741537,-79.9528444,3654m/data=!3m1!1e3!4m8!4m7!1m0!1m5!1m1!1s0x88531bb009e1c5b1:0x1eef0e034f6135da!2m2!1d-79.8622704!2d36.0603741?entry=ttu&g_ep=EgoyMDI2MDcwOC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '36px', color: '#ffffff', textDecoration: 'underline', fontWeight: 500, fontSize: '16px' }}>
              View on Map →
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '64px 16px', backgroundImage: 'linear-gradient(to right, #0052a3, #0284c7)', textAlign: 'center' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#ffffff', marginBottom: '24px' }} className="md:text-4xl">
            Ready to Schedule Your Appointment?
          </h2>
          <p style={{ fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px', maxWidth: '42rem', margin: '0 auto 32px' }}>
            Contact us today to book your visit. We look forward to providing you with exceptional healthcare.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }} className="sm:flex-row">
          <div
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 32px', backgroundColor: '#ffffff', color: '#0052a3', borderRadius: '8px', fontWeight: 600, cursor: 'default' }}
          >
            <Phone style={{ width: '20px', height: '20px' }} />
            (336) 579-2455
          </div>
            <Link
              href="/contact"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 32px', border: '2px solid #ffffff', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 600 }}
            >
              Contact Form
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1a1a1a', color: '#ffffff', padding: '48px 16px' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '32px' }}>
            <div>
              <h4 style={{ fontWeight: 'bold', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Heart style={{ width: '20px', height: '20px', color: '#0052a3' }} />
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
                  About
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

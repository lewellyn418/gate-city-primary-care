import Link from 'next/link'
import { Award, Heart, Phone } from 'lucide-react'

export default function About() {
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
      <section style={{ padding: '48px 16px', backgroundColor: '#f0f4f9', backgroundImage: 'linear-gradient(to bottom right, #e8f1f9, #ffffff)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }}>About Our Practice</h1>
          <p style={{ fontSize: '18px', color: '#4a5568' }}>Meet Dr. M.B. Bakare and discover our commitment to excellence in primary care.</p>
        </div>
      </section>

      {/* About Doctor */}
      <section style={{ padding: '64px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }}>Dr. M.B. Bakare</h2>
              <p style={{ fontSize: '18px', fontWeight: 600, color: '#0052a3', marginBottom: '24px' }}>MD, FACP, FHM, FCFP (SA)</p>
              
              <div style={{ color: '#4a5568', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p>Dr. M.B. Bakare is a board-certified internal medicine physician with over 15 years of clinical experience. He grew up in Nigeria and developed an early interest in medicine, influenced by his mother who is a retired registered nurse.</p>

                <p>Dr. Bakare completed his medical degree and residency training in Internal Medicine at prestigious institutions, where he developed a passion for primary care and patient advocacy. His clinical expertise spans chronic disease management, preventive care, and acute illness management.</p>

                <p>Outside of clinical practice, Dr. Bakare is committed to medical education and stays current with the latest advances in medicine through continuous professional development. He believes in building strong doctor-patient relationships based on trust, respect, and open communication.</p>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {/* Honors */}
                <div style={{ backgroundColor: '#f0f4f9', borderRadius: '8px', padding: '32px', border: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Award style={{ width: '24px', height: '24px', color: '#0052a3' }} />
                    Honors & Awards
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      'Board Certified, American Board of Internal Medicine',
                      'Recognition for Excellence in Patient Care',
                      'Fellow, American College of Physicians',
                      'Active Member, NC Medical Society',
                    ].map((honor) => (
                      <li key={honor} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{ width: '8px', height: '8px', backgroundColor: '#0052a3', borderRadius: '50%', marginTop: '6px', flexShrink: 0 }}></div>
                        <span style={{ color: '#4a5568' }}>{honor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Professional Affiliations */}
                <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '32px', border: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '20px' }}>Professional Affiliations</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      'American Medical Association',
                      'American College of Physicians',
                      'North Carolina Medical Society',
                      'Guilford County Medical Society',
                    ].map((affiliation) => (
                      <li key={affiliation} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#4a5568' }}>
                        <div style={{ width: '8px', height: '8px', backgroundColor: '#0052a3', borderRadius: '50%' }}></div>
                        {affiliation}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section style={{ padding: '64px 16px', backgroundColor: '#f0f4f9', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '48px', textAlign: 'center' }}>Our Philosophy</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            {[
              { title: 'Patient-Centered Care', description: 'We place our patients at the center of everything we do, ensuring their voices are heard and their needs are met.' },
              { title: 'Evidence-Based Medicine', description: 'Our clinical decisions are grounded in the latest medical research and best practices.' },
              { title: 'Compassionate Service', description: 'We treat each patient with dignity, respect, and genuine care in a supportive environment.' },
            ].map((philosophy, idx) => (
              <div key={idx} style={{ backgroundColor: '#ffffff', borderRadius: '8px', padding: '32px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '12px' }}>{philosophy.title}</h3>
                <p style={{ color: '#4a5568', lineHeight: '1.6' }}>{philosophy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section style={{ padding: '64px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '48px', textAlign: 'center' }}>What We Offer</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', marginBottom: '48px' }}>
            {[
              { title: 'Comprehensive Primary Care', items: ['Physical exams', 'Chronic disease management', 'Preventive care planning', 'Health maintenance'] },
              { title: 'Acute Care Services', items: ['Illness assessment and treatment', 'Diagnostic testing', 'Minor procedures', 'Follow-up care'] },
            ].map((service, idx) => (
              <div key={idx} style={{ backgroundColor: '#f0f4f9', borderRadius: '8px', padding: '32px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }}>{service.title}</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {service.items.map((item) => (
                    <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#4a5568' }}>
                      <div style={{ width: '8px', height: '8px', backgroundColor: '#0052a3', borderRadius: '50%' }}></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link href="/services" style={{ display: 'inline-block', padding: '12px 32px', backgroundColor: '#0052a3', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, cursor: 'pointer' }}>
              Explore All Services
            </Link>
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

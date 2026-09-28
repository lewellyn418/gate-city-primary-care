'use client'

import Link from 'next/link'
import { Award, Heart, Phone } from 'lucide-react'

export default function About() {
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
              Meet Our Team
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
            Meet Our Team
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
      <section style={{ padding: '32px 16px 24px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '0px' }}>Meet Our Team</h1>
        </div>
      </section>

      {/* About Doctor */}
      <section style={{ padding: '48px 16px 80px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '32px', alignItems: 'start' }} className="grid-cols-1 md:grid-cols-[300px_1fr] md:gap-[60px]">
            {/* Doctor Image */}
            <div>
              <img src="/dr-bakare.png" alt="Dr. M.B. Bakare" style={{ width: '100%', height: 'auto', borderRadius: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', objectFit: 'cover' }} />
            </div>

            {/* Biography and Honors */}
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                {/* Doctor Info */}
                <div>
                  <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>Dr. M.B. Bakare</h2>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#17a2a2', marginBottom: '28px', letterSpacing: '0.5px' }}>MD, FACP, FHM, FCFP (SA), DABOM (Obesity Medicine)</p>
                  
                  <div style={{ color: '#4a5568', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '18px', fontSize: '16px' }}>
                    <p style={{ margin: 0 }}>Dr. M.B. Bakare is a board-certified internal medicine physician with over 30 years of clinical experience. He grew up in Nigeria and developed an early interest in medicine, influenced by his mother who was a retired registered nurse.</p>

                    <p style={{ margin: 0 }}>Dr. Bakare completed his medical degree and residency training in Internal Medicine at prestigious institutions, where he developed a passion for primary care and patient advocacy. His clinical expertise spans chronic disease management, preventive care, and acute illness management.</p>

                    <p style={{ margin: 0 }}>Outside of clinical practice, Dr. Bakare is committed to medical education and stays current with the latest advances in medicine through continuous professional development. He believes in building strong doctor-patient relationships based on trust, respect, and open communication.</p>
                  </div>
                </div>
                {/* Honors */}
                <div style={{ backgroundColor: '#f8fafb', borderRadius: '12px', padding: '36px', border: '1px solid #e2e8f0', borderLeft: '4px solid #17a2a2' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', margin: '0 0 24px 0' }}>
                    <Award style={{ width: '20px', height: '20px', color: '#17a2a2', flexShrink: 0 }} />
                    Honors & Awards
                  </h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {[
                      'Board Certified, American Board of Internal Medicine',
                      'Recognition for Excellence in Patient Care',
                      'Fellow, American College of Physicians',
                      'Active Member, NC Medical Society',
                    ].map((honor) => (
                      <li key={honor} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{ width: '6px', height: '6px', backgroundColor: '#17a2a2', borderRadius: '50%', marginTop: '7px', flexShrink: 0 }}></div>
                        <span style={{ color: '#4a5568', fontSize: '15px' }}>{honor}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Professional Affiliations */}
                <div style={{ backgroundColor: '#f8fafb', borderRadius: '12px', padding: '36px', border: '1px solid #e2e8f0', borderLeft: '4px solid #17a2a2' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '24px', margin: '0 0 24px 0' }}>Professional Affiliations</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {[
                      'American Medical Association',
                      'American College of Physicians',
                      'North Carolina Medical Society',
                      'Guilford County Medical Society',
                    ].map((affiliation) => (
                      <li key={affiliation} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#4a5568', fontSize: '15px' }}>
                        <div style={{ width: '6px', height: '6px', backgroundColor: '#17a2a2', borderRadius: '50%' }}></div>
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

      {/* Additional Provider */}
      <section style={{ padding: '48px 16px 80px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '32px', alignItems: 'start' }} className="grid-cols-1 md:grid-cols-[300px_1fr] md:gap-[60px]">
            <div>
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/emerald-wrDSAFbjuIQ3C2p0XhaKWa7l7sq45Q.png" alt="Gate City Primary Care and Aesthetics provider" style={{ width: '100%', height: 'auto', borderRadius: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', objectFit: 'cover' }} />
            </div>
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                <div>
                  <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '8px' }}>Emerald Picarra</h2>
                  <p style={{ fontSize: '16px', fontWeight: 700, color: '#17a2a2', marginBottom: '28px', letterSpacing: '0.5px' }}>RN, MSN, FNP-C</p>
                  <div style={{ color: '#4a5568', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '18px', fontSize: '16px' }}>
                    <p style={{ margin: 0 }}>Emerald Picarra is a board-certified Nurse Practitioner (NP) with more than 24 years of experience as a registered nurse (RN). Originally from the Philippines, she began her nursing career as an RN before continuing her professional journey in the United States. She earned her Master of Science in Nursing from Winston Salem State University in May 2022 and subsequently became a board-certified Family Nurse Practitioner through the American Academy of Nurse Practitioners. Emerald is currently completing her Doctor of Nursing Practice (DNP) at the University of North Carolina at Greensboro, and she is expected to graduate in December 2026.</p>
                    <p style={{ margin: 0 }}>While working at Forsyth Medical, 90% of the patient population she worked with were post-stroke patients. This inspired her to expand her role in healthcare and do more for her patients—not only managing their existing health conditions, but also focusing on preventive healthcare, early intervention, health promotion, and providing evidence-based, patient-centered care.</p>
                    <p style={{ margin: 0 }}>Emerald continued her career in Virginia in 2003, then moved to North Carolina in 2006 with her husband. Together, they have built a life in the Triad area and have three beautiful children. Emerald is a devoted wife, mother, and hardworking Nurse Practitioner. She is very family-oriented and loves to travel. She also joins her two sons in their volunteer work with Crosby Scholars.</p>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                  <div style={{ backgroundColor: '#f8fafb', borderRadius: '12px', padding: '36px', border: '1px solid #e2e8f0', borderLeft: '4px solid #17a2a2' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', margin: '0 0 24px 0' }}>Professional Affiliations</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {['American Academy of Nurse Practitioners', 'American Nurses Association', 'North Carolina Nurses Association', 'Winston Salem State University Alumni Association'].map((affiliation) => (
                        <li key={affiliation} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div style={{ width: '6px', height: '6px', backgroundColor: '#17a2a2', borderRadius: '50%', marginTop: '7px', flexShrink: 0 }}></div>
                          <span style={{ color: '#3f5570', fontSize: '15px', lineHeight: '1.5' }}>{affiliation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Team Member */}
      <section style={{ padding: '0 16px 80px 16px', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '32px', alignItems: 'start' }} className="grid-cols-1 md:grid-cols-[300px_1fr] md:gap-[60px]">
            <div>
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kamen%20headshot-tHCdnZIvOWbOXMXpI6B7DNLYuNQJTO.png" alt="Kamen Bakare" style={{ width: '100%', height: 'auto', borderRadius: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', objectFit: 'cover' }} />
            </div>
            <div>
              <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', margin: '0 0 8px 0' }}>Kamen Bakare</h2>
              <p style={{ color: '#17a2a2', fontSize: '18px', fontWeight: 600, margin: '0 0 24px 0' }}>B.Pharm, Dip BusM</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: '#4a5568', fontSize: '16px', lineHeight: '1.7' }}>
                <p style={{ margin: 0 }}>Kamen Bakare holds a pharmacy degree from Wits University in Johannesburg, South Africa, and a business management diploma from Damelin School of Business in Cape Town. Following a 12-year career in pharmacy and pharmacy management, she emigrated with her husband to the U.S. in 2002 and stepped into her next major chapter of motherhood. She is a proud mom of two daughters attending Ivy League universities, the elder at Yale and the younger at Columbia.</p>
                <p style={{ margin: 0 }}>Upon completing her pharmacy internship at Moses Cone Hospital in Greensboro, she transitioned into business management by co-founding and managing Gate City Primary Care Center alongside Dr. Bakare. Here, her dual expertise uniquely positioned her to integrate high-quality, compassionate patient care with strategic operational insight.</p>
                <p style={{ margin: 0 }}>She strives to build community and establish shared responsibility between healthcare providers and patients, working as a team toward the common goal of health and wellness. Under her direction, the practice also performs a community service by training medical assistants and healthcare administrators to help build capacity throughout North Carolina.</p>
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

      {/* CTA Section */}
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
                  Meet Our Team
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
            &copy; 2026 Gate City Primary Care Center Center. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

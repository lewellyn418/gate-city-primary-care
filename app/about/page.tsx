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
            <span style={{ fontWeight: 'bold', color: '#1a1a1a', fontSize: '18px' }} className="hidden sm:inline">Gate City Primary Care</span>
          </Link>
          
          <div style={{ display: 'none', gap: '32px' }} className="md:flex">
            <Link href="/" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>Home</Link>
            <Link href="/about" style={{ color: '#0052a3', textDecoration: 'none', fontWeight: 600, fontSize: '16px', cursor: 'pointer' }}>About</Link>
            <Link href="/services" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>Services</Link>
            <Link href="/contact" style={{ color: '#1a1a1a', textDecoration: 'none', fontWeight: 500, fontSize: '16px', cursor: 'pointer' }}>Contact</Link>
          </div>

          <a href="https://16063.portal.athenahealth.com/" target="_blank" rel="noopener noreferrer" style={{ padding: '8px 16px', backgroundColor: '#0052a3', color: '#ffffff', borderRadius: '8px', textDecoration: 'none', fontWeight: 500, fontSize: '14px', cursor: 'pointer' }}>
            Patient Portal
          </a>

        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '48px 16px', backgroundColor: '#f0f4f9', backgroundImage: 'linear-gradient(to bottom right, #e8f1f9, #ffffff)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1a1a1a', marginBottom: '16px' }} className="md:text-5xl">About Our Practice</h1>
          <p style={{ fontSize: '18px', color: '#4a5568' }}>Meet Dr. M.B. Bakare and discover our commitment to excellence in primary care.</p>
        </div>
      </section>

      {/* About Doctor */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Dr. M.B. Bakare</h2>
              <p className="text-lg font-semibold text-primary mb-6">MD, FACP, FHM, FCFP (SA)</p>
              
              <div className="prose prose-sm text-muted-foreground space-y-4 max-w-none">
                <p>
                  Dr. M.B. Bakare is a board-certified internal medicine physician with over 15 years of clinical experience. He grew up in Nigeria and developed an early interest in medicine, influenced by his mother who is a retired registered nurse.
                </p>
                
                <p>
                  Dr. Bakare obtained his medical degree (MBChB) from Obafemi Awolowo University College of Health Sciences Medical School in Nigeria. Following his medical training in Nigeria, he gained further experience and family practice training in South Africa, where he met his wife.
                </p>
                
                <p>
                  His pursuit of advanced medical knowledge led him to Rochester Regional Health, an affiliate of the University of Rochester in Rochester, NY, where he completed his residency training in Internal Medicine and Primary Care. He became Board Certified by the American Board of Internal Medicine and moved to Greensboro, NC in 2005.
                </p>
                
                <p>
                  Since arriving in the Triad, Dr. Bakare has gained extensive internal medicine experience through service at Cone Health and Novant Health networks, spanning 12 years in the Greensboro community. He and his wife are delighted to call Greensboro home and are proud parents of two active daughters involved in school, church, and community activities.
                </p>
                
                <p>
                  Dr. Bakare is a well-rounded physician who values family time, enjoys traveling and sightseeing, and is dedicated to providing personalized, compassionate care to his patients.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Honors */}
              <div className="bg-secondary rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Award className="w-6 h-6 text-primary" />
                  Honors & Awards
                </h3>
                <ul className="space-y-4">
                  {[
                    'Fellow of the American College of Physicians (FACP)',
                    'Fellow in Hospital Medicine, Society of Hospital Medicine (FHM)',
                    'Fellow of the College of Family Practitioners of South Africa (FCFP SA)',
                    'Board Certified in Internal Medicine',
                  ].map((honor) => (
                    <li key={honor} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{honor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Professional Affiliations */}
              <div className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-2xl font-bold text-foreground mb-6">Professional Affiliations</h3>
                <ul className="space-y-3">
                  {[
                    'Greensboro Medical Society',
                    'Greater Greensboro Society of Medicine Alliance',
                    'North Carolina Medical Society',
                    'Society of Hospital Medicine',
                    'American College of Physicians',
                    'American Medical Association',
                  ].map((affiliation) => (
                    <li key={affiliation} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      {affiliation}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-16 md:py-20 bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Our Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Patient-Centered Care',
                description: 'We believe in treating each patient as an individual with unique needs and concerns, providing personalized care that considers their complete health picture.',
              },
              {
                title: 'Evidence-Based Medicine',
                description: 'Our treatment decisions are grounded in the latest medical research and best practices, ensuring you receive the most effective and current care available.',
              },
              {
                title: 'Compassionate Service',
                description: 'We understand that healthcare can be stressful. Our team is committed to creating a welcoming, supportive environment for all our patients.',
              },
            ].map((philosophy, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4">{philosophy.title}</h3>
                <p className="text-muted-foreground">{philosophy.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">What We Offer</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {[
              {
                title: 'Comprehensive Primary Care',
                items: ['Annual physical exams', 'Management of chronic diseases', 'Preventive care', 'Immunizations and vaccinations'],
              },
              {
                title: 'Acute Care Services',
                items: ['Treatment of acute illnesses', 'Minor injury care', 'Diagnostic testing', 'Referrals to specialists'],
              },
              {
                title: 'Wellness & Prevention',
                items: ['Health screenings', 'Lifestyle counseling', 'Medication management', 'Patient education'],
              },
              {
                title: 'Special Services',
                items: ['Extended appointment times', 'Continuity of care', 'In-network insurance acceptance', 'Patient accessibility'],
              },
            ].map((service, idx) => (
              <div key={idx} className="bg-secondary rounded-lg p-8 border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Schedule Your Appointment Today
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the quality care and compassion that Gate City Primary Care Center is known for.
          </p>
              <div
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px 32px', backgroundColor: '#ffffff', color: '#0052a3', borderRadius: '8px', fontWeight: 600, cursor: 'default' }}
              >
                <Phone className="w-5 h-5" />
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
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>Gate City Primary Care</h3>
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
            &copy; 2024 Gate City Primary Care Center. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

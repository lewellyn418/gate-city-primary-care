import Link from 'next/link'
import { Award, Heart, Phone } from 'lucide-react'

export default function About() {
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
              <Link href="/about" className="text-foreground text-primary font-medium">
                About
              </Link>
              <Link href="/services" className="text-foreground hover:text-primary transition-colors font-medium">
                Services
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Our Practice</h1>
          <p className="text-xl text-muted-foreground">Meet Dr. M.B. Bakare and discover our commitment to excellence in primary care.</p>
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
          <a
            href="tel:336-579-2455"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-semibold"
          >
            <Phone className="w-5 h-5" />
            (336) 579-2455
          </a>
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

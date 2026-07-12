import Link from 'next/link'
import { Heart, Phone, CheckCircle } from 'lucide-react'

export default function Services() {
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
              <Link href="/services" className="text-foreground text-primary font-medium">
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground">Comprehensive healthcare solutions for your entire family.</p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {[
              {
                title: 'Primary Care',
                description: 'Your first step to better health. Our primary care services provide comprehensive medical evaluation and treatment for patients of all ages.',
                services: [
                  'Annual physical exams and wellness checks',
                  'Management of chronic conditions (diabetes, hypertension, asthma)',
                  'Preventive health screenings',
                  'Vaccinations and immunizations',
                  'Minor injury and illness treatment',
                  'Prescription management and refills',
                ],
              },
              {
                title: 'Preventive Care & Wellness',
                description: 'Prevention is the best medicine. We focus on keeping you healthy through regular screenings, health education, and lifestyle counseling.',
                services: [
                  'Annual health screenings',
                  'Cholesterol and blood pressure monitoring',
                  'Cancer screenings and referrals',
                  'Lifestyle and nutrition counseling',
                  'Smoking cessation programs',
                  'Weight management support',
                ],
              },
              {
                title: 'Acute Care',
                description: 'When illness or injury strikes, we&apos;re here to help. We provide prompt evaluation and treatment for acute medical conditions.',
                services: [
                  'Cold and flu treatment',
                  'Respiratory infections',
                  'Gastrointestinal issues',
                  'Urinary tract infections',
                  'Minor wounds and injuries',
                  'Antibiotic therapy when appropriate',
                ],
              },
              {
                title: 'Chronic Disease Management',
                description: 'We help you manage ongoing health conditions with compassionate, evidence-based care tailored to your needs.',
                services: [
                  'Diabetes management and education',
                  'Hypertension control',
                  'Heart disease prevention and management',
                  'Asthma and COPD management',
                  'Thyroid disorder management',
                  'Medication optimization',
                ],
              },
              {
                title: 'Diagnostic Services',
                description: 'Advanced diagnostic capabilities to accurately identify and treat your health concerns.',
                services: [
                  'In-office laboratory testing',
                  'EKG (electrocardiogram)',
                  'Rapid flu and strep testing',
                  'Urinalysis',
                  'Blood work and bloodwork analysis',
                  'Referrals to specialists when needed',
                ],
              },
              {
                title: 'Patient Education & Support',
                description: 'Knowledge is power. We provide comprehensive health education to help you make informed decisions about your care.',
                services: [
                  'Disease-specific education',
                  'Medication education',
                  'Lifestyle modification guidance',
                  'Preventive health information',
                  'Insurance and billing support',
                  'Referral coordination',
                ],
              },
            ].map((service, idx) => (
              <div key={idx} className="border-b border-border pb-16 last:border-b-0 last:pb-0">
                <h2 className="text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                <p className="text-lg text-muted-foreground mb-8">{service.description}</p>
                <div className="grid md:grid-cols-2 gap-8">
                  {service.services.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Why Choose Gate City Primary Care?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Experienced Physician',
                description: 'Dr. Bakare brings 15+ years of clinical experience and board certification in internal medicine.',
              },
              {
                title: 'Comprehensive Care',
                description: 'From prevention to acute care, we handle the full spectrum of primary healthcare needs.',
              },
              {
                title: 'Extended Appointment Times',
                description: 'We take time with each patient to ensure thorough evaluation and personalized treatment.',
              },
              {
                title: 'Insurance Accepted',
                description: 'In-network with most major insurance providers for your convenience.',
              },
              {
                title: 'Convenient Location',
                description: 'Located in Greensboro, NC for easy access from the greater Triad area.',
              },
              {
                title: 'Patient-Centered Approach',
                description: 'Your health and wellbeing are our top priorities in every interaction.',
              },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 border border-border">
                <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Insurance Accepted</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            We accept most major insurance plans. If you have questions about your coverage, please contact our office.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              'Blue Cross Blue Shield',
              'United Healthcare',
              'Aetna',
              'Cigna',
              'Medicare',
              'Medicaid',
            ].map((insurance) => (
              <div key={insurance} className="bg-secondary rounded-lg p-6 text-center border border-border">
                <p className="font-semibold text-foreground">{insurance}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-8 text-sm">
            If your insurance provider is not listed, please contact our office at (336) 579-2455 to confirm coverage.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule your appointment today and experience the quality care that Gate City Primary Care Center is known for.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:336-579-2455"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary rounded-lg hover:bg-gray-100 transition-colors font-semibold"
            >
              <Phone className="w-5 h-5" />
              (336) 579-2455
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary transition-colors font-semibold"
            >
              Contact Us
            </Link>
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

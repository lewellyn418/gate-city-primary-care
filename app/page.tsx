import Link from 'next/link'
import Image from 'next/image'
import { Phone, MapPin, Award, Users, Heart } from 'lucide-react'

export default function Page() {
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

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                Quality Primary Care You Can Trust
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Dedicated to delivering compassionate and quality care for adolescents and adults in our Greensboro, NC community. Dr. M.B. Bakare brings over 15 years of medical experience and genuine care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:336-579-2455" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                  <Phone className="w-5 h-5" />
                  Call for Appointment
                </a>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold">
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative h-96 md:h-full min-h-96 bg-gradient-to-br from-blue-100 to-transparent rounded-2xl flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <Heart className="w-24 h-24 mx-auto opacity-20 mb-4" />
                <p>Medical Professional</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">15+</h3>
              <p className="text-muted-foreground">Years of Experience</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">5000+</h3>
              <p className="text-muted-foreground">Patients Served</p>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-primary" />
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-2">100%</h3>
              <p className="text-muted-foreground">Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">About Our Practice</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We are committed to providing comprehensive, compassionate, and quality healthcare to our patients. Our goal is to build long-term relationships with our patients and help them achieve optimal health and wellness through evidence-based medicine and personalized care.
              </p>
              <h3 className="text-2xl font-bold text-foreground mb-4 mt-8">Why Choose Us?</h3>
              <ul className="space-y-3">
                {['Board-certified physician', 'Comprehensive care', 'Personalized treatment plans', 'In-network with most insurers', 'Extended appointment times'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Practice Hours</h3>
              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="space-y-4">
                  {[
                    { day: 'Monday - Friday', time: '8:00 AM - 5:00 PM' },
                    { day: 'Saturday', time: 'By Appointment' },
                    { day: 'Sunday', time: 'Closed' },
                  ].map((schedule) => (
                    <div key={schedule.day} className="flex justify-between items-center pb-4 border-b border-border last:border-b-0">
                      <span className="font-semibold text-foreground">{schedule.day}</span>
                      <span className="text-muted-foreground">{schedule.time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-primary rounded-lg p-6 text-white">
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location
                </h4>
                <p className="mb-4">Greensboro, NC</p>
                <Link href="/contact" className="inline-block text-white underline hover:no-underline">
                  View on Map →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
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
                className="bg-secondary rounded-lg p-8 hover:shadow-lg transition-shadow border border-border"
              >
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <Link href="/services" className="text-primary font-semibold hover:text-primary/80 transition-colors">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-semibold">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section className="py-16 md:py-20 bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Insurance Accepted</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            We are in-network with most major insurance providers. If you do not see your insurance listed below, please don&apos;t hesitate to contact our office.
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
              <div key={insurance} className="bg-white rounded-lg p-6 text-center border border-border hover:border-primary transition-colors">
                <p className="font-semibold text-foreground">{insurance}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Schedule Your Appointment?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today to book your visit. We look forward to providing you with exceptional healthcare.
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
              Contact Form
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

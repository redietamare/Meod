"use client"

import { useState, useEffect } from "react"
import {
  Menu,
  X,
  ChevronDown,
  Award,
  Users,
  Target,
  Lightbulb,
  Star,
  Flag as Flask,
  Microscope,
  TestTube,
  Droplets,
  Package,
  Headphones,
  DollarSign,
  Truck,
  Settings,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
  Building,
  Heart,
} from "lucide-react"

export default function MEODTradingWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Update active section based on scroll position
      const sections = ["home", "about", "products", "services", "why-choose", "contact"]
      const current = sections.find((section) => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)

      const revealElements = document.querySelectorAll(".animate-reveal, .animate-reveal-left, .animate-reveal-right")
      revealElements.forEach((element) => {
        const rect = element.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight - 100
        if (isVisible) {
          element.classList.add("revealed")
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "products", label: "Products" },
    { id: "services", label: "Services" },
    { id: "why-choose", label: "Why Choose Us" },
    { id: "contact", label: "Contact" },
  ]

  return (
    <div className="bg-[#0f1c32] text-white min-h-screen">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#0f1c32]/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo%20%282%29.jpg-uw2GMbL2MYgs1DrjlOFcVL5OAtfbpn.jpeg"
                alt="MEOD Trading PLC Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-[#a48b4b] font-bold text-xl">MEOD Trading</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-[#a48b4b] ${
                    activeSection === item.id ? "text-[#a48b4b]" : "text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-[#a48b4b] transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#0f1c32]/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block px-3 py-2 text-base font-medium w-full text-left transition-colors duration-200 hover:text-[#a48b4b] ${
                    activeSection === item.id ? "text-[#a48b4b]" : "text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1c32] via-[#1a2b47] to-[#0f1c32]"></div>
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            <span className="text-[#a48b4b]">MEOD</span> Trading PLC
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed animate-slide-up">
            A leading importer and supplier of high-quality laboratory essentials, catering to the diverse needs of
            research institutions, educational facilities, healthcare providers, and industrial laboratories across
            Ethiopia.
          </p>
          <button
            onClick={() => scrollToSection("about")}
            className="inline-flex items-center px-8 py-3 bg-[#a48b4b] text-[#0f1c32] font-semibold rounded-lg hover:bg-[#b8965a] transition-all duration-300 transform hover:scale-105"
          >
            Learn More
            <ChevronDown className="ml-2" size={20} />
          </button>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-[#0f1c32] to-[#1a2b47]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a48b4b] mb-4">About Us</h2>
            <div className="w-24 h-1 bg-[#a48b4b] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-[#1a2b47] p-8 rounded-lg animate-reveal-left card-hover">
              <Building className="text-[#a48b4b] mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-[#a48b4b] mb-4">Who We Are</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Our company was founded through young entrepreneurs who believe entrepreneurship is the empowerment to
                identify, create and action innovative opportunities. It is established to be one of the leading
                suppliers of laboratory chemicals.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our products include laboratory equipment, glassware, laboratory reagents and solutions, LC-MS, LR,
                AR/ACS, GC Solvents, culture media, water testing kits and other chemicals for research and specialty
                purposes.
              </p>
            </div>
            <div className="bg-[#1a2b47] p-8 rounded-lg animate-reveal-right card-hover">
              <Heart className="text-[#a48b4b] mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-[#a48b4b] mb-4">Our Commitment</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                We are dedicated to our customers and believe in long-term partnerships realizing mutual growth. We
                encourage our customers to procure only the highest quality chemicals and laboratory essentials through
                us.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our dedicated teams of expertise are always ready to help our clients solve all sourcing problems, be
                they related to chemicals or laboratory equipment.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-[#1a2b47] p-8 rounded-lg animate-reveal-left card-hover">
              <Target className="text-[#a48b4b] mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-[#a48b4b] mb-4">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                To provide our customers with reliable and cutting-edge laboratory solutions, ensuring access to the
                finest chemicals, reagents, equipment, glassware, and water testing kits. We strive to build long-term
                partnerships based on trust, integrity, and exceptional customer service.
              </p>
            </div>
            <div className="bg-[#1a2b47] p-8 rounded-lg animate-reveal-right card-hover">
              <Lightbulb className="text-[#a48b4b] mb-4" size={48} />
              <h3 className="text-2xl font-semibold text-[#a48b4b] mb-4">Our Vision</h3>
              <p className="text-gray-300 leading-relaxed">
                To be the preferred partner for all laboratory needs, recognized for our comprehensive product range,
                competitive pricing, and unwavering commitment to customer satisfaction.
              </p>
            </div>
          </div>

          <div className="animate-reveal">
            <h3 className="text-2xl font-semibold text-[#a48b4b] mb-8 text-center">Our Values</h3>
            <div className="grid md:grid-cols-5 gap-6">
              {[
                {
                  icon: Award,
                  title: "Quality",
                  desc: "We prioritize the highest quality standards in all our products and services.",
                },
                {
                  icon: Users,
                  title: "Integrity",
                  desc: "We conduct our business with honesty, transparency, and ethical practices.",
                },
                {
                  icon: Target,
                  title: "Customer Focus",
                  desc: "We are dedicated to understanding and meeting the unique requirements of our customers.",
                },
                {
                  icon: Lightbulb,
                  title: "Innovation",
                  desc: "We continuously explore and adopt new technologies and solutions to enhance our offerings.",
                },
                {
                  icon: Star,
                  title: "Excellence",
                  desc: "We strive for excellence in all aspects of our operations, from procurement to delivery.",
                },
              ].map((value, index) => (
                <div key={index} className="text-center p-6 bg-[#1a2b47] rounded-lg card-hover transition-colors">
                  <value.icon className="text-[#a48b4b] mx-auto mb-4" size={40} />
                  <h4 className="text-lg font-semibold text-[#a48b4b] mb-2">{value.title}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Range Section */}
      <section id="products" className="py-20 bg-[#0f1c32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a48b4b] mb-4">Our Product Range</h2>
            <div className="w-24 h-1 bg-[#a48b4b] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Flask,
                title: "Laboratory Chemicals, Solvents & Reagents",
                items: [
                  "• Analytical Reagent Grade",
                  "• For synthesis, Microbiology and molecular biology Grade",
                  "• HPLC Grade",
                  "• Spectroscopy Grade",
                  "• Meets IP/BP/USP/EP standards",
                  "• And more...",
                ],
              },
              {
                icon: Microscope,
                title: "Laboratory Equipment",
                items: [
                  "• Spectrophotometers",
                  "• Microscopes",
                  "• PH Meters",
                  "• Centrifuges",
                  "• Incubators",
                  "• Autoclaves",
                  "• Water Baths",
                  "• Laminar air flow",
                  "• And more...",
                ],
              },
              {
                icon: TestTube,
                title: "Laboratory Glassware",
                items: [
                  "• Beakers",
                  "• Flasks (Erlenmeyer)",
                  "• Measuring Cylinder",
                  "• Pipettes and micropipettes",
                  "• Burettes",
                  "• Test Tubes",
                  "• Funnels",
                  "• And more...",
                ],
              },
              {
                icon: Droplets,
                title: "Water Testing Kits",
                items: [
                  "• For various parameters like pH, hardness, conductivity, chlorine, etc.",
                  "• Palintest multi parameter photometers and associated reagents",
                ],
              },
            ].map((product, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#1a2b47] to-[#243552] p-6 rounded-lg card-hover animate-reveal"
              >
                <product.icon className="text-[#a48b4b] mb-4" size={48} />
                <h3 className="text-xl font-semibold text-[#a48b4b] mb-4">{product.title}</h3>
                <ul className="text-gray-300 space-y-2 text-sm">
                  {product.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-b from-[#1a2b47] to-[#0f1c32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a48b4b] mb-4">Our Services</h2>
            <div className="w-24 h-1 bg-[#a48b4b] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Package,
                title: "Product Supply",
                desc: "We offer a wide range of products from reputable manufacturers worldwide.",
              },
              {
                icon: Headphones,
                title: "Technical Support",
                desc: "Our knowledgeable team provides expert guidance and support to our customers.",
              },
              {
                icon: DollarSign,
                title: "Competitive Pricing",
                desc: "We strive to offer the most competitive prices in the market.",
              },
              {
                icon: Truck,
                title: "Fast and Reliable Delivery",
                desc: "We ensure timely and efficient delivery of orders.",
              },
              {
                icon: Settings,
                title: "Custom Solutions",
                desc: "We can tailor solutions to meet specific customer requirements.",
              },
            ].map((service, index) => (
              <div key={index} className="bg-[#0f1c32] p-8 rounded-lg text-center card-hover animate-reveal">
                <service.icon className="text-[#a48b4b] mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-[#a48b4b] mb-4">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose" className="py-20 bg-[#0f1c32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a48b4b] mb-4">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-[#a48b4b] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Extensive Product Range",
                desc: "Access to a wide variety of high-quality laboratory products.",
              },
              { title: "Unmatched Expertise", desc: "Benefit from our team's in-depth knowledge and experience." },
              {
                title: "Customer-Centric Approach",
                desc: "We prioritize your needs and strive to exceed your expectations.",
              },
              { title: "Reliable and Timely Service", desc: "Experience prompt and efficient order fulfillment." },
              {
                title: "Strong Partnerships",
                desc: "We collaborate with leading manufacturers to bring you the best products.",
              },
            ].map((reason, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 bg-[#1a2b47] rounded-lg card-hover animate-reveal"
              >
                <CheckCircle className="text-[#a48b4b] flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-lg font-semibold text-[#a48b4b] mb-2">{reason.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{reason.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-t from-[#1a2b47] to-[#0f1c32]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-[#a48b4b] mb-4">Contact Us</h2>
            <div className="w-24 h-1 bg-[#a48b4b] mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="animate-reveal">
              {/* <h3 className="text-2xl font-semibold text-[#a48b4b] mb-6 text-center">Get in Touch</h3> */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <Mail className="text-[#a48b4b] flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold text-white mb-2">Email Addresses</h4>
                      <p className="text-gray-300">General inquiry: info@meodchemicals.com</p>
                      <p className="text-gray-300">Corporate issues: partnerships@meodchemicals.com</p>
                      <p className="text-gray-300">Sales & marketing: marketing@meodchemicals.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="text-[#a48b4b] flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold text-white mb-2">Phone Numbers</h4>
                      <p className="text-gray-300">+251-913-10-39-46</p>
                      <p className="text-gray-300">+251-956-62-62-11</p>
                      <p className="text-gray-300">+251-956-62-62-12</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <MapPin className="text-[#a48b4b] flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-semibold text-white mb-2">Address</h4>
                      <p className="text-gray-300">Kirkos Shopping Center, A-217</p>
                      <p className="text-gray-300">Addis Ababa, Ethiopia</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#1a2b47] p-6 rounded-lg card-hover">
                  <h4 className="text-lg font-semibold text-[#a48b4b] mb-4">Business Hours</h4>
                  <div className="space-y-2 text-gray-300">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1c32] border-t border-gray-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo%20%282%29.jpg-uw2GMbL2MYgs1DrjlOFcVL5OAtfbpn.jpeg"
                alt="MEOD Trading PLC Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="text-[#a48b4b] font-bold">MEOD Trading PLC</span>
            </div>
            <p className="text-gray-400 text-sm">© 2024 MEOD Trading PLC. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

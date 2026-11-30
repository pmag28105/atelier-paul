import { useState } from "react"
import { siteConfig } from "../config/siteConfig"
import { Button } from "../components/ui/Button"
import { Link } from "react-router-dom"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function DesignServices() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "room-design",
    description: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="min-h-screen bg-alabaster-50">
      {/* Hero */}
      <section className="py-20 px-6 bg-alabaster-100">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
            Interior Design
          </p>
          <h1 className="text-5xl md:text-6xl font-display font-semibold text-espresso-900 mb-6">
            Design Services
          </h1>
          <p className="text-espresso-600 max-w-2xl mx-auto text-lg leading-relaxed">
            From first consultation to final styling, our designers work with you
            to transform your space through furniture, lighting, and decor.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 bg-alabaster-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-card p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-terracotta-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-terracotta-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                </svg>
              </div>
              <h2 className="font-display text-2xl font-semibold text-espresso-900 mb-4">
                Room Design
              </h2>
              <p className="text-espresso-600 text-sm leading-relaxed">
                Complete room transformation including furniture curation, layout planning, and sourcing.
              </p>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-card p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-terracotta-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-terracotta-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect width="20" height="14" x="2" y="7" rx="2" />
                  <path d="M7 21h10" />
                </svg>
              </div>
              <h2 className="font-display text-2xl font-semibold text-espresso-900 mb-4">
                Decluttering &amp; Reorganization
              </h2>
              <p className="text-espresso-600 text-sm leading-relaxed">
                Space planning and organizational solutions for cluttered or underutilized rooms.
              </p>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-card p-8 text-center">
              <div className="w-16 h-16 mx-auto bg-terracotta-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-terracotta-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m21.83 11.5-9-5.5L2 18v1h18l8-8v-1z" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <h2 className="font-display text-2xl font-semibold text-espresso-900 mb-4">
                Styling &amp; Accessories
              </h2>
              <p className="text-espresso-600 text-sm leading-relaxed">
                Final styling with custom lighting, rugs, and decor to complete the look.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* North Carolina Showroom info */}
      <section className="py-20 px-6 bg-alabaster-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-terracotta-600 font-sans font-semibold uppercase tracking-wider text-sm mb-4">
                Visit the Showroom
              </p>
              <h2 className="text-4xl font-display font-semibold text-espresso-900 mb-6">
                {siteConfig.showroom.label}
              </h2>
              <p className="text-espresso-600 leading-relaxed mb-8">
                Our showroom in the Charlotte Design District features full-scale
                room vignettes with our most popular furniture pieces in live
                settings. Book a private appointment to view the workshop floor.
              </p>
              <ul className="space-y-4 text-espresso-600">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
                  <span>
                    {siteConfig.showroom.address}
                    <br />
                    {siteConfig.showroom.city}, {siteConfig.showroom.state} {siteConfig.showroom.zip}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.phone}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.email}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-terracotta-600 flex-shrink-0 mt-0.5" />
                  <span>{siteConfig.showroom.hours}</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-card p-8">
              <h3 className="text-2xl font-display font-semibold text-espresso-900 mb-6">
                Request a Consultation
              </h3>

              {submitted ? (
                <div className="text-center py-12">
                  <p className="text-2xl font-display font-semibold text-espresso-900 mb-4">
                    Thank you, {form.name?.split(" ")[0] || "friend"}!
                  </p>
                  <p className="text-espresso-600">
                    Your design consultation request has been received. We'll be in
                    touch shortly to schedule your appointment.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                    >
                      <option value="room-design">Room Design</option>
                      <option value="decluttering">Decluttering &amp; Reorganization</option>
                      <option value="styling">Styling &amp; Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-sm font-sans font-medium text-espresso-700 mb-2">
                      Tell us about your space
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      value={form.description}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-alabaster-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-terracotta-500 bg-white"
                      placeholder="Room size, style preferences, timeline..."
                    />
                  </div>

                  <Button type="submit" size="default" className="w-full">
                    Request Consultation
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

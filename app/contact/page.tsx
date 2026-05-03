"use client"

import type React from "react"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-12">Contact Us</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                    <Phone size={20} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">Phone</h3>
                </div>
                <p className="text-muted-foreground">+1 (555) 123-4567</p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                    <Mail size={20} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">Email</h3>
                </div>
                <p className="text-muted-foreground">info@kkmotorworld.com</p>
                <p className="text-muted-foreground">sales@kkmotorworld.com</p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                    <MapPin size={20} className="text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">Address</h3>
                </div>
                <p className="text-muted-foreground">123 Luxury Avenue</p>
                <p className="text-muted-foreground">Beverly Hills, CA 90210</p>
              </div>

              <div className="bg-card rounded-lg p-6 border border-border">
                <h4 className="font-semibold text-foreground mb-3">Business Hours</h4>
                <ul className="text-muted-foreground space-y-1 text-sm">
                  <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
                  <li>Saturday: 10:00 AM - 4:00 PM</li>
                  <li>Sunday: Closed</li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-card rounded-lg p-8 border border-border">
                <div className="space-y-6">
                  <div>
                    <label className="block text-foreground font-medium mb-2">Name</label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2">Phone</label>
                    <Input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground"
                    >
                      <option value="">Select a subject...</option>
                      <option value="inquiry">General Inquiry</option>
                      <option value="test-drive">Test Drive Request</option>
                      <option value="trade-in">Trade-In Inquiry</option>
                      <option value="financing">Financing Question</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-foreground font-medium mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell us more..."
                      rows={5}
                      className="w-full px-3 py-2 bg-background border border-border rounded-md text-foreground"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                    Send Message
                  </Button>

                  {submitted && (
                    <div className="bg-green-900/20 border border-green-700 text-green-100 rounded-lg p-4">
                      Thank you! We'll get back to you soon.
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

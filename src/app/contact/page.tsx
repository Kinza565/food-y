'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '@/components/SectionHeading'
import Button from '@/components/Button'
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react'
import { toast } from 'react-hot-toast'

export default function ContactPage() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    toast.success('Message sent! We will get back to you soon.')
    const form = e.target as HTMLFormElement
    form.reset()
  }

  return (
    <div className="pt-32 pb-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Get in Touch"
          subtitle="Contact Us"
          centered
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 space-y-8"
            >
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20 flex-shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-widest mb-1">Call Us</p>
                  <p className="text-text-secondary">+92 300 1234567</p>
                  <p className="text-text-secondary">+92 21 34567890</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/20 flex-shrink-0">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-text-secondary">support@foody.com</p>
                  <p className="text-text-secondary">info@foody.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20 flex-shrink-0">
                  <MapPin className="text-blue-500" size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="text-text-secondary">123 Food Street, Phase 6 DHA, Karachi, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center border border-green-500/20 flex-shrink-0">
                  <Clock className="text-green-500" size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-widest mb-1">Working Hours</p>
                  <p className="text-text-secondary">Mon - Sun: 10:00 AM - 02:00 AM</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12"
            >
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MessageSquare size={20} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white">Send us a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Your Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Subject</label>
                  <input
                    required
                    type="text"
                    placeholder="How can we help?"
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-sm font-bold text-text-secondary uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Type your message here..."
                    className="w-full bg-secondary border border-border rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary transition-colors resize-none"
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <Button
                    type="submit"
                    isLoading={isLoading}
                    className="w-full py-4 text-lg group"
                  >
                    Send Message
                    <Send className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

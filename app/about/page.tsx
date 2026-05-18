'use client'

import { useState } from 'react'
import { SmoothScroll } from '@/components/animations/smooth-scroll'
import { Navigation } from '@/components/sections/navigation'
import { BackgroundGradientAnimation } from '@/components/animations/background-gradient'
import { WhoWeWork } from '@/components/sections/who-we-work'
import { Credibility } from '@/components/sections/credibility'
import { Footer } from '@/components/sections/footer'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Sparkles, Send, Check } from 'lucide-react'
import { TiltCard } from '@/components/ui/tilt-card'
import { HoverButton } from '@/components/ui/hover-button'

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSuccess(true)
    setFormData({ name: '', email: '', company: '', message: '' })
    setTimeout(() => setIsSuccess(false), 5000)
  }

  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-background overflow-x-hidden text-white">
        <BackgroundGradientAnimation 
          interactive={true} 
          containerClassName="fixed inset-0 z-0" 
        />
        
        <Navigation />
        
        {/* Sub-Hero Section */}
        <section className="relative z-10 pt-36 pb-16 px-6 sm:px-8 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-3 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                OUR MISSION & PARTNERSHIP
              </span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Engineering Value. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                Demanding Excellence.
              </span>
            </h1>
            
            <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-2xl">
              We align branding narrative to real-world search intent, constructing pre-sales ecosystems for organizations focused on long-term authority and results.
            </p>
          </div>
        </section>

        {/* Ideal partners section */}
        <div className="relative z-10 border-t border-white/5 bg-black/10 backdrop-blur-[2px]">
          <WhoWeWork />
        </div>

        {/* Credibility section */}
        <div className="relative z-10 border-t border-white/5 bg-black/20 backdrop-blur-[2px] py-12">
          <Credibility />
        </div>

        {/* Contact Form Section */}
        <section id="contact" className="relative z-10 py-24 px-6 sm:px-8 lg:px-8 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Contact text details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-white mb-4">
                  Connect With Us
                </h2>
                <p className="text-zinc-400 font-light leading-relaxed">
                  Ready to evaluate your growth model? Fill out the form, and our strategy director will personally review your digital channels and benchmarking signals before we hop on a call.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-400">Email Us</h4>
                    <a href="mailto:hello@geodishadigital.com" className="text-base font-light text-white hover:text-orange-400 transition-colors">
                      hello@geodishadigital.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-400">Call Us</h4>
                    <a href="tel:+918637373116" className="text-base font-light text-white hover:text-orange-400 transition-colors">
                      +91 8637373116
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-zinc-400">Office Location</h4>
                    <p className="text-base font-light text-white">
                      Kolkata, West Bengal, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glassmorphic Contact Form */}
            <div className="lg:col-span-7">
              <TiltCard className="p-8 md:p-10 border border-white/10 bg-black/40 backdrop-blur-2xl rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-24 -mt-24 h-64 w-64 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />
                
                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Company / Institution</label>
                    <input
                      type="text"
                      required
                      placeholder="University of Analytics"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Message / Growth Goals</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your goals and challenges..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 transition-colors resize-none"
                    />
                  </div>

                  <HoverButton
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="w-full py-4 bg-orange-500/20 text-orange-500 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.2)] hover:shadow-[0_0_35px_rgba(249,115,22,0.4)] flex items-center justify-center gap-2 group"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
                    ) : isSuccess ? (
                      <>
                        <Check className="w-5 h-5 text-orange-500" />
                        Message Sent Successfully!
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </HoverButton>
                </form>
              </TiltCard>
            </div>
            
          </div>
        </section>

        <Footer />
      </main>
    </SmoothScroll>
  )
}

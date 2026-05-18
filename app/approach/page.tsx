'use client'

import { SmoothScroll } from '@/components/animations/smooth-scroll'
import { Navigation } from '@/components/sections/navigation'
import { BackgroundGradientAnimation } from '@/components/animations/background-gradient'
import { TheGap } from '@/components/sections/the-gap'
import { CoreBelief } from '@/components/sections/core-belief'
import { Footer } from '@/components/sections/footer'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react'
import { TiltCard } from '@/components/ui/tilt-card'
import { TextEffect } from '@/components/ui/text-effect'

export default function ApproachPage() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-background overflow-x-hidden text-white">
        <BackgroundGradientAnimation 
          interactive={true} 
          containerClassName="fixed inset-0 z-0" 
        />
        
        <Navigation />
        
        {/* Sub-Hero Section */}
        <section className="relative z-10 pt-36 pb-20 px-6 sm:px-8 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-3 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                METHODOLOGY & FRAMEWORK
              </span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              An Intelligence-Led <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                Demand Generation Engine
              </span>
            </h1>
            
            <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-2xl">
              We replace guesswork with granular demand signaling and competitive benchmarking. Here is how we design systems that build authority and scale conversion predictably.
            </p>
          </div>
        </section>

        {/* Existing strategic components */}
        <div className="relative z-10 border-t border-white/5 bg-black/10 backdrop-blur-[2px]">
          <CoreBelief />
          <TheGap />
        </div>

        {/* Deeper Framework Breakdown Grid */}
        <section className="relative z-10 py-24 px-6 sm:px-8 lg:px-8 max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Our Approach Succeeds
            </h2>
            <p className="text-zinc-400 font-light max-w-xl">
              Most agencies focus entirely on top-of-funnel clicks. We engineer a holistic pipeline that guarantees high intent and retention.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <TiltCard className="p-8 border border-white/10 bg-black/30 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 border border-orange-500/20">
                <CheckCircle2 className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. Continuous Diagnostics</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                We monitor intent signals in real time, constantly auditing why accounts stall, where drops occur, and how we can refine conversion.
              </p>
            </TiltCard>

            <TiltCard className="p-8 border border-white/10 bg-black/30 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20">
                <ShieldCheck className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. Trust Assets First</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                Before putting money into paid media, we build high-fidelity trust signals—case studies, reviews, and interactive models—so clicks don't bounce.
              </p>
            </TiltCard>

            <TiltCard className="p-8 border border-white/10 bg-black/30 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6 border border-amber-500/20">
                <Sparkles className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. Unified Funnels</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">
                From first impression on social media down to the CRM dashboard, all touchpoints are tracked and analyzed inside a single dashboard.
              </p>
            </TiltCard>
          </div>
        </section>

        <Footer />
      </main>
    </SmoothScroll>
  )
}

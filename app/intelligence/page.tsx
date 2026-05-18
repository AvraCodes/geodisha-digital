'use client'

import { SmoothScroll } from '@/components/animations/smooth-scroll'
import { Navigation } from '@/components/sections/navigation'
import { BackgroundGradientAnimation } from '@/components/animations/background-gradient'
import { IntelligenceModel } from '@/components/sections/intelligence-model'
import { PlatformPreview } from '@/components/sections/platform-preview'
import { Footer } from '@/components/sections/footer'
import { motion } from 'framer-motion'
import { Eye, Layers, LineChart, Sparkles } from 'lucide-react'
import { TiltCard } from '@/components/ui/tilt-card'

export default function IntelligencePage() {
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
              <Layers className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                PROPRIETARY ARCHITECTURE
              </span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Data-Backed <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                Growth Engineering
              </span>
            </h1>
            
            <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-2xl">
              Our 3-layered system integrates active demand signals, credibility assets, and programmatic conversion so your brand turns attention into performance.
            </p>
          </div>
        </section>

        {/* Core Model Component */}
        <div className="relative z-10 border-t border-white/5 bg-black/10 backdrop-blur-[2px]">
          <IntelligenceModel />
        </div>

        {/* Platform Preview Section */}
        <div className="relative z-10 bg-black/20 border-t border-b border-white/5 py-12">
          <PlatformPreview />
        </div>

        {/* Deeper insights inside intelligence */}
        <section className="relative z-10 py-24 px-6 sm:px-8 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Turn Invisible Analytics <br />
                Into Outsized Outcomes
              </h2>
              <p className="text-zinc-400 font-light leading-relaxed mb-6">
                Most branding agencies only talk about impressions, and most performance agencies only talk about clicks. We tie both together under an integrated growth architecture. 
              </p>
              <p className="text-zinc-400 font-light leading-relaxed">
                By indexing search queries, mapping competitor messaging gaps, and deploying high-converting custom templates, we create an optimized system designed to scale.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <TiltCard className="p-6 border border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center mb-4 border border-orange-500/20">
                  <LineChart className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Granular Intent</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  We look past generic keywords to find high-intent commercial and transactional behaviors.
                </p>
              </TiltCard>

              <TiltCard className="p-6 border border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="w-10 h-10 rounded-lg bg-red-500/15 flex items-center justify-center mb-4 border border-red-500/20">
                  <Eye className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Zero Blindspots</h3>
                <p className="text-zinc-400 text-xs font-light leading-relaxed">
                  End-to-end attribution from initial search down to CRM pipelines and revenue metrics.
                </p>
              </TiltCard>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </SmoothScroll>
  )
}

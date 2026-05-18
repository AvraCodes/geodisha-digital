'use client'

import { SmoothScroll } from '@/components/animations/smooth-scroll'
import { Navigation } from '@/components/sections/navigation'
import { BackgroundGradientAnimation } from '@/components/animations/background-gradient'
import { Services } from '@/components/sections/services'
import { Nurturing } from '@/components/sections/nurturing'
import { Footer } from '@/components/sections/footer'
import { motion } from 'framer-motion'
import { Cpu, Server, Sparkles, Terminal } from 'lucide-react'
import { TiltCard } from '@/components/ui/tilt-card'

export default function ServicesPage() {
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
              <Cpu className="w-4 h-4 text-orange-500 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                CAPABILITIES & SOLUTIONS
              </span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
              Growth Systems <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                Engineered to Convert
              </span>
            </h1>
            
            <p className="text-xl text-zinc-400 font-light leading-relaxed max-w-2xl">
              We design and construct custom demand pipes—integrating positioning frameworks, performance spend, lifecycle tracking, and sales enablement dashboards.
            </p>
          </div>
        </section>

        {/* Services Component */}
        <div className="relative z-10 border-t border-white/5 bg-black/10 backdrop-blur-[2px]">
          <Services />
        </div>

        {/* Lead Nurturing Component */}
        <div className="relative z-10 border-t border-white/5 bg-black/20 backdrop-blur-[2px] py-12">
          <Nurturing />
        </div>

        {/* Technical Integrations */}
        <section className="relative z-10 py-24 px-6 sm:px-8 lg:px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Full-Stack Technical <br />
                CRM & Pipeline Setup
              </h2>
              <p className="text-zinc-400 font-light leading-relaxed mb-6">
                A system is only as good as its integrations. We don't just hand off strategy slides; we configure your systems to collect signals cleanly and deliver them straight to your sales team.
              </p>
              
              <div className="space-y-4">
                {[
                  'Custom Webhooks & REST API routing',
                  'Bidirectional CRM syncing (Hubspot, Zoho, Salesforce)',
                  'Lead routing logic and auto-assignment',
                  'Closed-loop revenue attribution models'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                    <span className="text-sm font-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-6">
                <Terminal className="w-5 h-5 text-orange-500" />
                <span className="text-xs font-mono text-zinc-500">SYSTEMS CONFIG</span>
              </div>
              <div className="space-y-4 font-mono text-xs text-zinc-400">
                <div className="p-3 rounded-lg bg-zinc-900/50 border border-white/5">
                  <span className="text-orange-400">const</span> pipeline = <span className="text-amber-300">new</span> <span className="text-white">GrowthEngine</span>({`{`}
                  <div className="pl-4">
                    leadScoring: <span className="text-green-400">'behavioral'</span>,
                    attribution: <span className="text-green-400">'multi-touch'</span>,
                    syncInterval: <span className="text-blue-400">1000</span>
                  </div>
                  {`});`}
                </div>
                <div className="p-3 rounded-lg bg-zinc-900/50 border border-white/5">
                  <span className="text-zinc-500">// Sync lead signals to CRM dashboard</span>
                  <br />
                  <span className="text-orange-400">await</span> pipeline.<span className="text-white">syncLeadSignals</span>(visitorId);
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </SmoothScroll>
  )
}

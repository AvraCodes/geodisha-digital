'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'
import { Layers, Network, ChevronRight, Activity, ArrowRight } from 'lucide-react'

import type { VerticalType } from '@/lib/types'

interface NurturingProps {
  vertical?: VerticalType
}

export function Nurturing({ vertical = 'general' }: NurturingProps) {
  const [activeTab, setActiveTab] = useState<'lifecycle' | 'channels'>('lifecycle')

  const stages = [
    { title: 'Anonymous Visitor', desc: 'Identified solely by initial entry channel, region, and landing page interaction.' },
    { title: 'Known Lead', desc: 'First-party data collected through a high-value checklist download, enquiry, or chatbot query.' },
    { title: 'Engaged Lead', desc: 'Consistently consumes middle-funnel content, opens emails, or joins informational webinars.' },
    { title: 'Sales-Ready Opportunity', desc: 'Behavior proves clear intent (e.g. checking counselor availability or pricing pages). Caliber scores match perfectly.' },
    { title: 'Customer / Lost', desc: 'Enrollment, transactional sign-off, or definitive placement into inactive retargeting loops.' }
  ]

  const channels = [
    { name: 'Website', role: 'Primary intent and qualification layer', desc: 'The hub where anonymous visitors are analyzed, qualified, and captured based on action intent.' },
    { name: 'Content', role: 'Answers sales questions in advance', desc: 'High-value narrative assets designed to overcome conversion hurdles before counselor or sales interaction.' },
    { name: 'SEO', role: 'Long-cycle education and informed demand', desc: 'Sustained visibility targeting high-intent programmatic search keywords to ensure discovery authority.' },
    { name: 'Paid Media', role: 'Accelerates proven intent', desc: 'Precision retargeting and acquisition media designed to scale proven messaging pathways.' },
    { name: 'Automation', role: 'Signal collection—not noise', desc: 'Automated email and WhatsApp triggers mapping prospect interactions to score actual qualification.' }
  ]

  return (
    <section className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      
      {/* Structural visual background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3 block">
              Pre-Sales Intelligence
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
              How We Think About Leads & Nurturing
            </h2>
            <p className="text-zinc-400 font-light text-base sm:text-lg">
              GeoDisha treats marketing as an automated diagnostic system. We observe behavior, qualify interest, and trigger sales engagement only when intent is statistically proven.
            </p>
          </div>
        </RevealSection>

        {/* Dynamic Philosophy Summary Card */}
        <RevealSection delay={0.1}>
          <TiltCard className="mb-12 p-6 sm:p-8 border border-zinc-200 dark:border-white/10 rounded-2xl backdrop-blur-md bg-white/40 dark:bg-black/20 hover:border-orange-500/30 transition-all duration-500 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-wide">
                  Nurturing Is Not Communication. <span className="text-orange-400">It&apos;s Qualification.</span>
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {['What prospects explore', 'How deeply they engage', 'Whether intent builds over time', 'Which actions signal readiness'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2.5 text-zinc-700 dark:text-zinc-300 font-light text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-zinc-200 dark:border-white/10 pt-6 md:pt-0 md:pl-8 flex-shrink-0">
                <p className="text-base sm:text-lg font-medium text-orange-400">
                  Sales is activated only when <br className="hidden sm:inline" />
                  behavior proves intent—not when a form is filled.
                </p>
                <p className="text-xs text-zinc-500 mt-1 uppercase tracking-wider font-semibold">
                  Marketing Observes. Data Decides.
                </p>
              </div>
            </div>
          </TiltCard>
        </RevealSection>

        {/* Dynamic Tab Switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100/80 dark:bg-black/40 p-1 backdrop-blur-md relative">
            <button
              onClick={() => setActiveTab('lifecycle')}
              onMouseEnter={() => setActiveTab('lifecycle')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer relative z-10 ${
                activeTab === 'lifecycle'
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <Layers className="w-4 h-4" />
              Lifecycle System
            </button>
            <button
              onClick={() => setActiveTab('channels')}
              onMouseEnter={() => setActiveTab('channels')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer relative z-10 ${
                activeTab === 'channels'
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <Network className="w-4 h-4" />
              Channel Strategy
            </button>
          </div>
        </div>

        {/* Dynamic Content Pane */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            {activeTab === 'lifecycle' ? (
              <motion.div
                key="lifecycle"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white tracking-wide">
                    A Single, Controlled Lifecycle Flow
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light mt-1 max-w-xl mx-auto">
                    Every prospect moves through one standardized, metric-driven pipeline. No assumptions, no artificial score inflation.
                  </p>
                </div>

                {/* Stepper Timeline Cards */}
                <div className="grid md:grid-cols-5 gap-4 relative">
                  
                  {/* Visual connecting line in background (desktop only) */}
                  <div className="absolute top-[40px] left-[10%] right-[10%] h-0.5 bg-zinc-200/50 dark:bg-white/5 hidden md:block z-0" />

                  {stages.map((stage, index) => (
                    <TiltCard 
                      key={index}
                      className="p-5 border border-zinc-200 dark:border-white/10 rounded-xl backdrop-blur-md bg-white/40 dark:bg-black/20 hover:border-orange-500/30 transition-all duration-300 relative z-10 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                            <span className="text-xs text-orange-400 font-bold">{index + 1}</span>
                          </div>
                          {index < 4 && (
                            <ChevronRight className="w-4 h-4 text-zinc-600 hidden md:block" />
                          )}
                        </div>
                        <h4 className="font-bold text-zinc-900 dark:text-white text-sm tracking-wide">{stage.title}</h4>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">{stage.desc}</p>
                      </div>
                    </TiltCard>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-8 border-t border-white/5 text-zinc-400 text-xs tracking-wider uppercase font-semibold">
                  <span className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-orange-500" /> Defined Entry Conditions
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-orange-500" /> Expected Behavior Metrics
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-orange-500" /> Measurement Logic Gates
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="channels"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="space-y-6"
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white tracking-wide">
                    Purpose-Driven Channel Strategy
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light mt-1 max-w-xl mx-auto">
                    We scale promotional activities solely when evidence of high-value user intent supports the channel investment.
                  </p>
                </div>

                {/* Dynamic Channel Matrix */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {channels.map((channel, i) => (
                    <TiltCard 
                      key={i}
                      className="p-5 border border-zinc-200 dark:border-white/10 rounded-xl backdrop-blur-md bg-white/40 dark:bg-black/20 hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="text-orange-400 font-mono text-[10px] tracking-widest uppercase">
                          {channel.name}
                        </div>
                        <h4 className="font-bold text-zinc-900 dark:text-white text-sm tracking-wide leading-snug">{channel.role}</h4>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">{channel.desc}</p>
                      </div>
                    </TiltCard>
                  ))}
                </div>

                <div className="text-center pt-8 border-t border-white/5">
                  <p className="text-xs text-zinc-500 italic">
                    * No channel budget is scaled or sustained without clear data confirming active qualification momentum.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  )
}

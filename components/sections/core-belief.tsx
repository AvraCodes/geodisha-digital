'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const beliefContent = {
  general: {
    title1: "We Don't Start With Campaigns.",
    title2: "We Start With Intelligence.",
    intro: "Before any spend is scaled, GeoDisha decodes:",
    items: [
      'Demand and intent signals',
      'Market perception and credibility gaps',
      'Competitive positioning',
      'Conversion and decision behavior'
    ],
    question: "Where should you invest, how much, and why?"
  },
  education: {
    title1: "We Don't Start With Campaigns.",
    title2: "We Start With Intelligence.",
    intro: "Before spending a single rupee, we decode:",
    items: [
      'Demand, search & city-wise interest mapping',
      'University-level brand perception & credibility gaps',
      'Competitor positioning & admissions gaps',
      'Conversion & counseling enrollment behavior'
    ],
    question: "Where should the university invest, how much, and why?"
  },
  film: {
    title1: "We Don't Start With Hype.",
    title2: "We Start With Data.",
    intro: "Before launching promotional media, we analyze:",
    items: [
      'Cast Power Index & audience overlap',
      'Actor & director historical performance',
      'Regional strength & dubbing impact',
      'Social sentiment vs box office correlations'
    ],
    question: "Where should the theatrical or streaming spend be allocated, how much, and why?"
  },
  rcm: {
    title1: "We Don't Start With Outreach.",
    title2: "We Start With Intent.",
    intro: "Before launching lead campaigns, we map:",
    items: [
      'Healthcare practice sizes & geographic distribution',
      'Decision maker searching behaviors & search query data',
      'Common RCM pain points & practice objections',
      'Digital touchpoints and CRM qualification paths'
    ],
    question: "Which practices represent real, serious commercial intent and how do we target them?"
  },
  fnb: {
    title1: "We Don't Start With Broad Ads.",
    title2: "We Start With Local Pull.",
    intro: "Before spending on culinary media, we study:",
    items: [
      'Geographic search queries "near me"',
      'Cuisine preference variations by outlet location',
      'Competitor ratings & local review benchmarks',
      'Peak hour dining & order patterns'
    ],
    question: "Where is the highest search intent for dining, and how do we capture it locally?"
  },
  retail: {
    title1: "We Don't Start With Awareness.",
    title2: "We Start With Checkout.",
    intro: "Before investing in digital impressions, we optimize:",
    items: [
      'Buyer location & store proximity data',
      'Search query transaction intent indices',
      'Checkout funnel drop-off triggers',
      'Omnichannel purchase conversion paths'
    ],
    question: "Which customer actions signal absolute readiness to buy, online or in-store?"
  }
}

interface CoreBeliefProps {
  vertical?: VerticalType
}

export function CoreBelief({ vertical = 'general' }: CoreBeliefProps) {
  const current = beliefContent[vertical]
  const flowSteps = ['Data', 'Intelligence', 'Strategy', 'Execution', 'Outcomes']

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance">
                {current.title1}
              </h2>
              <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400 mb-12 text-balance">
                {current.title2}
              </h2>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <RevealSection delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={vertical}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <p className="text-base text-zinc-300 font-light leading-relaxed">
                  {current.intro}
                </p>
                <ul className="space-y-4">
                  {current.items.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      className="flex gap-3 text-foreground"
                    >
                      <span className="text-orange-500 font-medium">•</span>
                      <span className="text-zinc-300 text-sm sm:text-base font-light">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <TiltCard className="p-6 border border-white/10 bg-black/20 rounded-xl mt-8">
                  <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-2">
                    FOUNDATIONAL DIAGNOSTIC
                  </p>
                  <p className="text-lg font-medium text-orange-400">
                    {current.question}
                  </p>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </RevealSection>

          <RevealSection delay={0.2}>
            <div className="lg:pl-8 space-y-6">
              <p className="text-xs text-zinc-500 font-semibold uppercase tracking-widest">
                OUR METHODOLOGY FRAMEWORK
              </p>
              
              <div className="space-y-4">
                {flowSteps.map((step, index) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4"
                  >
                    <div className="flex items-center gap-3 w-full p-4 rounded-xl border border-white/5 bg-black/40 backdrop-blur-md hover:border-orange-500/30 transition-all group">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 font-mono text-xs group-hover:bg-orange-500 group-hover:text-black transition-colors">
                        0{index + 1}
                      </div>
                      <span className="font-bold text-white tracking-wide text-sm sm:text-base">{step}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <p className="text-xs text-zinc-500 font-light leading-relaxed pt-4">
                This is not a theoretical process slide. It is how every single engagement is architected and executed.
              </p>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}

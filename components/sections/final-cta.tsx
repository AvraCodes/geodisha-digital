'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { HoverButton } from '@/components/ui/hover-button'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const ctaContent = {
  general: {
    title: 'Build a Growth System That Thinks Before It Acts',
    sub: "Let's explore how intelligence can transform your growth trajectory.",
    btn1: 'Request an Intelligence Preview',
    btn2: 'Schedule a Conversation'
  },
  education: {
    title: 'Let’s Build a Predictable Growth & Reputation System',
    sub: 'Ready to transform your university admission funnel and institutional positioning?',
    btn1: 'Request a University Intelligence Preview',
    btn2: 'Schedule a Conversation'
  },
  film: {
    title: 'Launch Your Next Film With Predictable Data',
    sub: 'Ready to stop guessing regional pull and start driving opening box office velocity?',
    btn1: 'Get a Film Promotion Blueprint',
    btn2: 'Schedule a Consultation'
  },
  rcm: {
    title: 'Ready to Build a Smarter Growth Engine?',
    sub: "Let's talk about building a billing marketing system where sales reps speak less—and close more.",
    btn1: 'Request an RCM Funnel Diagnostic',
    btn2: 'Schedule a Conversation'
  },
  fnb: {
    title: 'Turn Hungry Searches Into Loyal Customers',
    sub: 'Ready to optimize your Google Business Profiles and geofenced paid ads to drive walk-ins?',
    btn1: 'Request F&B Marketing Audit',
    btn2: 'Schedule a Conversation'
  },
  retail: {
    title: 'Ready to Turn Retail Marketing Into Measurable Growth?',
    sub: 'Let’s build an omnichannel conversion strategy that delivers actual transactional sales—not vanity excuses.',
    btn1: 'Request Omnichannel Retail Audit',
    btn2: 'Schedule a Conversation'
  }
}

interface FinalCTAProps {
  vertical?: VerticalType
}

export function FinalCTA({ vertical = 'general' }: FinalCTAProps) {
  const current = ctaContent[vertical]

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      <div className="max-w-5xl mx-auto text-center">
        <RevealSection>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8 text-balance">
                {current.title}
              </h2>
              <p className="text-lg text-zinc-300 font-light mb-12 leading-relaxed max-w-3xl mx-auto">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <RevealSection delay={0.1}>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
            >
              <a href="#contact" className="w-full sm:w-auto">
                <HoverButton className="bg-orange-500/20 text-orange-500 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_35px_rgba(249,115,22,0.55)] w-full sm:w-auto">
                  {current.btn1}
                </HoverButton>
              </a>
              <a href="#contact" className="w-full sm:w-auto">
                <HoverButton className="bg-white/5 text-white/70 border border-white/10 hover:border-white/20 w-full sm:w-auto">
                  {current.btn2}
                </HoverButton>
              </a>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

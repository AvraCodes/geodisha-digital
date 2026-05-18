'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const credibilityContent = {
  general: {
    title: 'Why Clients Choose GeoDisha',
    reasons: [
      'Analytics-first, not campaign-first thinking',
      'Deep understanding of complex B2B buying journeys',
      'Experience across branding, demand, and conversion',
      'Outcome thinking—not vanity metrics'
    ],
    proof: 'Logos, anonymized case snapshots, or metrics can live here.'
  },
  education: {
    title: 'Why Institutions Work With Us',
    reasons: [
      'Analytics-first admissions approach',
      'Education-only strategic specialization',
      'Proven experience across institutional branding + admissions',
      'Clear outcome thinking (enrollments, not vanity metrics)'
    ],
    proof: 'University logos, anonymized enrollment case snapshots, and application lift metrics live here.'
  },
  film: {
    title: 'Why Film Teams Work With Us',
    reasons: [
      'Live analytics-led film promotion models',
      'Deep box office and OTT streaming demand tracking',
      'Vetted actor-crew-demographic performance indices',
      'Opening box office velocity focus—not just trailer views'
    ],
    proof: 'Star sentiment metrics, regional prioritizations, and live promotion charts live here.'
  },
  rcm: {
    title: 'Why RCM Leaders Trust Us',
    reasons: [
      'Analytics-driven medical practice filters',
      'Deep understanding of complex healthcare provider lifecycles',
      'Advanced API mapping between CRM systems & ad channels',
      'Lead-readiness scoring designed to maximize sales time'
    ],
    proof: 'Medical billing pipelines, practice manager intent triggers, and sales efficiency statistics live here.'
  },
  fnb: {
    title: 'Why Restaurant Brands Partner With Us',
    reasons: [
      'Precision local radius demand analysis and GBP optimization',
      'Deep menu-driven ordering funnel mapping',
      'Customer retention and brand repeat ordering systems',
      'Direct order growth and restaurant seat conversion metrics'
    ],
    proof: 'Cuisine search trends, geofenced ad impressions, and direct checkout growth metrics live here.'
  },
  retail: {
    title: 'Why Retailers Scale With Us',
    reasons: [
      'Precision location intelligence and buyer geofencing',
      'Closed-loop digital-to-physical store conversion tracking',
      'Advanced e-commerce remarketing & cart LTV lifecycles setup',
      'ROAS (Return on Ad Spend) and checkout conversion focus'
    ],
    proof: 'Transactional retail maps, cart recovery lifts, and offline footfall metrics live here.'
  }
}

interface CredibilityProps {
  vertical?: VerticalType
}

export function Credibility({ vertical = 'general' }: CredibilityProps) {
  const current = credibilityContent[vertical]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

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
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-12 text-balance">
                {current.title}
              </h2>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <motion.div
          className="space-y-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                >
                  <TiltCard className="flex gap-4 p-6 border border-white/10 rounded-lg bg-black/20 hover:bg-black/30 backdrop-blur-md transition-colors h-full">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-400 font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-zinc-300 font-light text-sm sm:text-base leading-relaxed pt-0.5">
                      {reason}
                    </p>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <RevealSection delay={0.4}>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="bg-black/20 backdrop-blur-md border border-white/10 rounded-lg p-8">
                <p className="text-xs text-orange-500 mb-4 font-bold tracking-widest uppercase">
                  SOCIAL PROOF & VERIFIED METRICS
                </p>
                <p className="text-zinc-300 text-sm font-light">
                  {current.proof}
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

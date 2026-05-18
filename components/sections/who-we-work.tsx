'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const partnersContent = {
  general: {
    title: 'Who We Work Best With',
    sub: 'Clarity on our ideal partnership',
    bestFor: [
      'Universities, institutions, and complex organizations',
      'Healthcare, professional services, and trust-led businesses',
      'Teams focused on long-term brand and conversion quality'
    ],
    notFor: [
      'Organizations chasing cheap leads or short-term spikes'
    ]
  },
  education: {
    title: 'Who This Is Built For',
    sub: 'Clarity of our higher education ICP',
    bestFor: [
      'Universities & Deemed Universities',
      'Autonomous Institutions & Large Colleges',
      'Institutions focused on long-term brand + enrollment quality'
    ],
    notFor: [
      'Institutions looking only for cheap leads or short-term campaigns'
    ]
  },
  film: {
    title: 'Who We Partner With',
    sub: 'Clarity on our cinematic scope',
    bestFor: [
      'Producers and directors seeking opening weekend predictability',
      'Film marketing heads wanting real-time sentiment diagnostics',
      'Production houses releasing theatrical or high-budget OTT films'
    ],
    notFor: [
      'Teams looking only for organic social spamming without spend analysis'
    ]
  },
  rcm: {
    title: 'Ideal Practice Partners',
    sub: 'Firms that gain the most efficiency',
    bestFor: [
      'Revenue Cycle Management and medical billing firms',
      'Credentialing and prior authorization specialists',
      'Healthcare service providers selling complex, trust-based solutions'
    ],
    notFor: [
      'Firms wanting high volumes of raw practitioner calls without qualifying practice scale'
    ]
  },
  fnb: {
    title: 'Ideal Food & Beverage Partners',
    sub: 'F&B brands engineered to scale',
    bestFor: [
      'Quick Service Restaurants (QSR) & cafe chains',
      'Casual and fine dining restaurants with seasonal peak demand',
      'Multi-location bakeries, dessert brands, & cloud kitchen chains'
    ],
    notFor: [
      'Single-seat roadside eateries with no online reservation or pickup delivery setup'
    ]
  },
  retail: {
    title: 'Ideal Retail Brand Partners',
    sub: 'Retailers who want growth, not guesswork',
    bestFor: [
      'E-commerce and DTC retail brands wanting direct digital checkouts',
      'Brick-and-mortar retail stores looking to increase geofenced physical footfall',
      'Retail teams looking to scale marketing with absolute clarity and ROI control'
    ],
    notFor: [
      'Drop shippers or brands relying solely on third-party marketplace discount sales'
    ]
  }
}

interface WhoWeWorkProps {
  vertical?: VerticalType
}

export function WhoWeWork({ vertical = 'general' }: WhoWeWorkProps) {
  const current = partnersContent[vertical]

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
                {current.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <RevealSection delay={0.1}>
            <TiltCard className="border border-orange-500/30 rounded-xl p-8 bg-orange-500/5 h-full">
              <h3 className="text-xl font-bold text-white mb-6">
                Built For
              </h3>
              <AnimatePresence mode="wait">
                <motion.div
                  key={vertical}
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {current.bestFor.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-black" />
                      </div>
                      <p className="text-zinc-300 font-light text-sm sm:text-base leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </TiltCard>
          </RevealSection>

          <RevealSection delay={0.15}>
            <TiltCard className="border border-red-500/30 rounded-xl p-8 bg-red-500/5 h-full">
              <h3 className="text-xl font-bold text-white mb-6">
                Not For
              </h3>
              <AnimatePresence mode="wait">
                <motion.div
                  key={vertical}
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {current.notFor.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="w-2 h-2 rounded-full bg-black" />
                      </div>
                      <p className="text-zinc-300 font-light text-sm sm:text-base leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
              <p className="text-xs text-zinc-500 mt-6 pt-6 border-t border-white/5 font-light">
                This absolute clarity protects outcomes—and guarantees a high-performing partnership for both sides.
              </p>
            </TiltCard>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}

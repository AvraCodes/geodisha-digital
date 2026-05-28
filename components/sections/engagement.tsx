'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { engagementContent } from '@/lib/verticals/content'

interface EngagementProps {
  vertical?: VerticalType
}

export function Engagement({ vertical = 'general' }: EngagementProps) {
  const current = engagementContent[vertical]

  return (
    <section className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <AnimatePresence>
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

        <div className="space-y-6 mb-12">
          <AnimatePresence>
            <motion.div
              key={vertical}
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <TiltCard className="flex gap-6 w-full p-6 rounded-xl hover:bg-zinc-200/50 dark:hover:bg-black/10 transition-colors border border-zinc-200 dark:border-white/5 bg-zinc-100/50 dark:bg-black/5">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500 font-bold text-lg">
                        0{index + 1}
                      </div>
                    </div>
                    <div className="flex-grow pt-1">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2 tracking-wide">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <RevealSection delay={0.3}>
          <AnimatePresence>
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="backdrop-blur-md bg-white/40 dark:bg-black/20 border border-zinc-200 dark:border-white/10 rounded-lg p-8 text-center">
                <p className="text-lg font-semibold text-orange-400">
                  {current.bottom}
                </p>
                <p className="text-zinc-500 text-xs mt-2 font-light tracking-wide uppercase">
                  Everything is grounded in data and measured against clear commercial outcomes.
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

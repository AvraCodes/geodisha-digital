'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { beliefContent } from '@/lib/verticals/content'

interface CoreBeliefProps {
  vertical?: VerticalType
}

export function CoreBelief({ vertical = 'general' }: CoreBeliefProps) {
  const current = beliefContent[vertical]
  const flowSteps = ['Data', 'Intelligence', 'Strategy', 'Execution', 'Outcomes']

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
            <AnimatePresence>
              <motion.div
                key={vertical}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <p className="text-base text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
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
                      <span className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base font-light">{item}</span>
                    </motion.li>
                  ))}
                </ul>
                
                <TiltCard className="p-6 border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/20 rounded-xl mt-8">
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
                    <div className="flex items-center gap-3 w-full p-4 rounded-xl border border-zinc-200/50 dark:border-white/5 bg-white/40 dark:bg-black/40 backdrop-blur-md hover:border-orange-500/30 transition-all group">
                      <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 font-mono text-xs group-hover:bg-orange-500 group-hover:text-black transition-colors">
                        0{index + 1}
                      </div>
                      <span className="font-bold text-zinc-900 dark:text-white tracking-wide text-sm sm:text-base">{step}</span>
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

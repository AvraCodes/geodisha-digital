'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { gapContent } from '@/lib/verticals/content'

interface TheGapProps {
  vertical?: VerticalType
}

export function TheGap({ vertical = 'general' }: TheGapProps) {
  const current = gapContent[vertical]

  return (
    <section id="approach" className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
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
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
                {current.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <AnimatePresence>
          <motion.div
            key={vertical}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 gap-4 mb-12"
          >
            {current.problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <TiltCard className="flex gap-4 p-4 border border-zinc-200 dark:border-white/10 rounded-lg backdrop-blur-md bg-white/40 dark:bg-black/20 hover:bg-zinc-200/50 dark:hover:bg-black/35 transition-colors">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    {problem}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <RevealSection delay={0.3}>
          <AnimatePresence>
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="border border-zinc-200 dark:border-white/10 rounded-lg p-8 backdrop-blur-md bg-white/40 dark:bg-black/20">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                  THE LOGIC GAP
                </h3>
                <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-light">
                  {current.bridge}
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

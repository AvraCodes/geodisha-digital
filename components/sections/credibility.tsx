'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { credibilityContent } from '@/lib/verticals/content'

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

  const itemVariants: any = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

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
          <AnimatePresence>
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
                  <TiltCard className="flex gap-4 p-6 border border-zinc-200 dark:border-white/10 rounded-lg bg-white/40 dark:bg-black/20 hover:bg-zinc-200/50 dark:hover:bg-black/30 backdrop-blur-md transition-colors h-full">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-400 font-bold text-sm">{index + 1}</span>
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300 font-light text-sm sm:text-base leading-relaxed pt-0.5">
                      {reason}
                    </p>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <RevealSection delay={0.4}>
          <AnimatePresence>
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="bg-white/40 dark:bg-black/20 backdrop-blur-md border border-zinc-200 dark:border-white/10 rounded-lg p-8">
                <p className="text-xs text-orange-500 mb-4 font-bold tracking-widest uppercase">
                  SOCIAL PROOF & VERIFIED METRICS
                </p>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm font-light">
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

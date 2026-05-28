'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { HoverButton } from '@/components/ui/hover-button'

import type { VerticalType } from '@/lib/types'
import { ctaContent } from '@/lib/verticals/content'

interface FinalCTAProps {
  vertical?: VerticalType
}

export function FinalCTA({ vertical = 'general' }: FinalCTAProps) {
  const current = ctaContent[vertical]

  return (
    <section className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      <div className="max-w-5xl mx-auto text-center">
        <RevealSection>
          <AnimatePresence>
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
              <p className="text-lg text-zinc-700 dark:text-zinc-300 font-light mb-12 leading-relaxed max-w-3xl mx-auto">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <RevealSection delay={0.1}>
          <AnimatePresence>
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
                <HoverButton className="bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-white/70 border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/20 w-full sm:w-auto">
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

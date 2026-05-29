'use client'

import { useState } from 'react'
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
  const [activePhase, setActivePhase] = useState(0)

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
              <p className="text-lg text-muted-foreground mb-8">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        {/* Phase Navigation Pills */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
          {current.steps.map((step, index) => (
            <button
              key={index}
              onClick={() => setActivePhase(index)}
              onMouseEnter={() => setActivePhase(index)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300 ${
                index === activePhase
                  ? 'bg-orange-500/10 border-orange-500/40 text-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.1)]'
                  : 'bg-white/40 dark:bg-black/20 border-zinc-200 dark:border-white/10 text-zinc-500 hover:border-orange-500/20 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              <span className={`w-6 h-6 rounded-md flex items-center justify-center font-mono text-xs ${
                index === activePhase
                  ? 'bg-orange-500 text-black font-bold'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
              }`}>
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline">{step.title}</span>
            </button>
          ))}
        </div>

        {/* Active Phase Detail */}
        <div className="mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${vertical}-${activePhase}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="flex gap-6 w-full p-6 sm:p-8 rounded-xl border border-orange-500/20 bg-orange-500/5 backdrop-blur-md">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-14 w-14 rounded-xl bg-orange-500 text-black font-bold text-xl font-mono">
                    {String(activePhase + 1).padStart(2, '0')}
                  </div>
                </div>
                <div className="flex-grow pt-1">
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 tracking-wide">
                    {current.steps[activePhase].title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                    {current.steps[activePhase].desc}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>

          {/* Remaining steps preview list */}
          <div className="mt-4 space-y-3">
            {current.steps.map((step, index) => {
              if (index === activePhase) return null
              return (
                <motion.button
                  key={index}
                  onClick={() => setActivePhase(index)}
                  onMouseEnter={() => setActivePhase(index)}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex gap-4 w-full p-4 rounded-xl text-left hover:bg-zinc-200/50 dark:hover:bg-black/10 transition-colors border border-zinc-200 dark:border-white/5 bg-zinc-100/50 dark:bg-black/5"
                >
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-500 font-bold text-sm font-mono flex-shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="flex-grow pt-0.5">
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-xs text-zinc-500 font-light mt-0.5 line-clamp-1">
                      {step.desc}
                    </p>
                  </div>
                </motion.button>
              )
            })}
          </div>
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


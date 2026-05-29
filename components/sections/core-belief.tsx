'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { beliefContent } from '@/lib/verticals/content'

const STEP_DETAILS = [
  { name: 'Data', detail: 'Aggregate first-party, behavioral, and competitive intelligence across every touchpoint before a single decision is made.' },
  { name: 'Intelligence', detail: 'Pattern recognition engines surface what raw data cannot — intent signals, market gaps, and timing windows.' },
  { name: 'Strategy', detail: 'Every channel, message, and budget allocation maps to a quantifiable commercial objective. No vanity plays.' },
  { name: 'Execution', detail: 'Campaigns deploy with built-in feedback loops, real-time optimization triggers, and cross-channel attribution.' },
  { name: 'Outcomes', detail: 'Revenue impact is measured, reported, and fed back into the intelligence layer for compounding returns.' },
]

const AUTO_ADVANCE_MS = 5000

interface CoreBeliefProps {
  vertical?: VerticalType
}

export function CoreBelief({ vertical = 'general' }: CoreBeliefProps) {
  const current = beliefContent[vertical]
  const [activeStep, setActiveStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const advance = useCallback(() => {
    setActiveStep((prev) => (prev + 1) % STEP_DETAILS.length)
    setProgress(0)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          advance()
          return 0
        }
        return prev + (100 / (AUTO_ADVANCE_MS / 50))
      })
    }, 50)
    return () => clearInterval(interval)
  }, [advance])

  const handleStepClick = (index: number) => {
    setActiveStep(index)
    setProgress(0)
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
              <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500 font-semibold uppercase tracking-widest">
                  OUR METHODOLOGY FRAMEWORK
                </p>
                <span className="text-[10px] font-mono text-orange-400 tracking-wider">
                  PHASE {String(activeStep + 1).padStart(2, '0')} / {String(STEP_DETAILS.length).padStart(2, '0')}
                </span>
              </div>
              
              <div className="space-y-3">
                {STEP_DETAILS.map((step, index) => {
                  const isActive = index === activeStep
                  const isPast = index < activeStep
                  return (
                    <motion.div
                      key={step.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      viewport={{ once: true }}
                    >
                      <button
                        onClick={() => handleStepClick(index)}
                        onMouseEnter={() => handleStepClick(index)}
                        className={`flex flex-col w-full text-left rounded-xl border backdrop-blur-md transition-all duration-300 overflow-hidden ${
                          isActive
                            ? 'border-orange-500/40 bg-orange-500/5 shadow-[0_0_20px_rgba(249,115,22,0.08)]'
                            : 'border-zinc-200/50 dark:border-white/5 bg-white/40 dark:bg-black/40 hover:border-orange-500/20'
                        }`}
                      >
                        <div className="flex items-center gap-3 w-full p-4">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs transition-colors duration-300 ${
                            isActive
                              ? 'bg-orange-500 text-black font-bold'
                              : isPast
                                ? 'bg-orange-500/20 border border-orange-500/30 text-orange-400'
                                : 'bg-orange-500/10 border border-orange-500/20 text-orange-500'
                          }`}>
                            0{index + 1}
                          </div>
                          <span className={`font-bold tracking-wide text-sm sm:text-base transition-colors ${
                            isActive ? 'text-orange-500' : 'text-zinc-900 dark:text-white'
                          }`}>{step.name}</span>
                          {isActive && (
                            <div className="ml-auto w-16 h-1 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                              <div
                                className="h-full bg-orange-500 rounded-full transition-[width] duration-75 ease-linear"
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          )}
                        </div>
                        <AnimatePresence>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <p className="px-4 pb-4 pl-[60px] text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                                {step.detail}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </button>
                    </motion.div>
                  )
                })}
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

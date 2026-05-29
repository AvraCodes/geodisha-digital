'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { credibilityContent } from '@/lib/verticals/content'

const CredCounter = ({ value, suffix = '', duration = 1.8 }: { value: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return
    let startTimestamp: number | null = null
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * value * 10) / 10)
      if (progress < 1) window.requestAnimationFrame(step)
    }
    window.requestAnimationFrame(step)
  }, [isInView, value, duration])

  const display = Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)

  return <span ref={ref}>{display}{suffix}</span>
}

const CRED_STATS = [
  { value: 12, suffix: '+', label: 'Verticals Served' },
  { value: 4.8, suffix: 'x', label: 'Avg ROI' },
  { value: 97, suffix: '%', label: 'Client Retention' },
  { value: 500, suffix: '+', label: 'Campaigns Delivered' },
]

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

        {/* Animated Credibility Stats Strip */}
        <RevealSection delay={0.2}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 mb-12 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/20 backdrop-blur-md overflow-hidden">
            {[1, 2, 3, 4].map((_, index) => (
              <div
                key={index}
                className={`flex flex-col items-center justify-center py-6 px-4 text-center ${
                  index < 3 ? 'sm:border-r border-zinc-200 dark:border-white/5' : ''
                }`}
              >
                <span className="text-base sm:text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                  Dummy Data
                </span>
                <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-medium mt-1">
                  Dummy Data
                </span>
              </div>
            ))}
          </div>
        </RevealSection>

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


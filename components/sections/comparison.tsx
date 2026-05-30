'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Zap, AlertTriangle } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

const OLD_WAY = [
  'Visibility without conversion systems',
  'Lead generation without nurturing journeys',
  'Social media without a brand strategy',
  'Counsellors handed cold, unqualified leads',
  'Spend scaled before demand is known',
  'Reporting that arrives after the result',
]

const NEW_WAY = [
  'High-intent demand generation — right query, right audience',
  'Conversion-focused funnel architecture',
  'Automated multi-channel nurturing (WhatsApp + email)',
  'Brand storytelling that builds trust over time',
  'Spend guided by demand and intent signals',
  'Live dashboards and continuous optimization',
]

export function Comparison() {
  const [side, setSide] = useState<'old' | 'new'>('new')

  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              The difference
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Two ways to grow.<br className="hidden sm:block" /> Only one is predictable.
            </h2>

            {/* Segmented toggle */}
            <div className="mt-8 inline-flex items-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/[0.04] p-1 relative">
              {(['old', 'new'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSide(s)}
                  className={`relative z-10 rounded-full px-5 py-2 text-sm font-medium transition-colors ${side === s ? (s === 'old' ? 'text-white' : 'text-black') : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
                >
                  {side === s && (
                    <motion.div
                      layoutId="comparison-mode-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className={`absolute inset-0 rounded-full -z-10 ${s === 'new' ? 'bg-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.5)]' : 'bg-zinc-600 dark:bg-zinc-700'}`}
                    />
                  )}
                  {s === 'old' ? 'The Old Way' : 'The GeoDisha Way'}
                </button>
              ))}
            </div>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-5 relative">
          {/* center VS */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 h-12 w-12 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-900 font-mono text-xs font-bold text-zinc-400">
            VS
          </div>

          {/* OLD */}
          <motion.div
            animate={{
              opacity: side === 'old' ? 1 : 0.5,
              scale: side === 'old' ? 1 : 0.985,
            }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] p-7 sm:p-9"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 ring-1 ring-red-500/20">
                <AlertTriangle className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">The Old Way</h3>
                <p className="text-xs text-zinc-500">Campaign-first guesswork</p>
              </div>
            </div>
            <ul className="space-y-3">
              {OLD_WAY.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-400"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-red-500/10">
                    <X className="h-3 w-3 text-red-500" />
                  </span>
                  <span className="line-through decoration-red-500/30">{t}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* NEW */}
          <motion.div
            animate={{
              opacity: side === 'new' ? 1 : 0.5,
              scale: side === 'new' ? 1 : 0.985,
            }}
            transition={{ duration: 0.4 }}
            className="relative overflow-hidden rounded-3xl border border-orange-500/40 bg-gradient-to-br from-orange-500/[0.08] to-transparent p-7 sm:p-9"
          >
            <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-orange-500/15 blur-3xl" />
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/20 ring-1 ring-orange-500/30">
                <Zap className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">The GeoDisha Way</h3>
                <p className="text-xs text-orange-500/80">Intelligence-first systems</p>
              </div>
            </div>
            <ul className="space-y-3 relative z-10">
              {NEW_WAY.map((t, i) => (
                <motion.li
                  key={t}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-200"
                >
                  <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-orange-500/20">
                    <Check className="h-3 w-3 text-orange-500" />
                  </span>
                  <span>{t}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={side}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-10 text-center text-base sm:text-lg font-light text-zinc-600 dark:text-zinc-300"
          >
            {side === 'new'
              ? <>Growth did not come from more leads. It came from <span className="font-semibold text-orange-500">better structuring, nurturing, and conversion.</span></>
              : <>More spend on the same broken funnel only buys <span className="font-semibold text-red-500">more expensive disappointment.</span></>}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

// NOTE: price ranges are indicative placeholders — confirm real commercials before launch.
const TIERS = [
  {
    name: 'Intelligence Sprint',
    tag: 'Start here',
    project: '₹1.5L', retainer: '₹1.5L',
    unit: 'one-time',
    desc: 'A 30-day diagnostic that tells you exactly where to invest, and why.',
    features: ['Demand & intent analysis', 'Funnel & website audit', 'Competitor benchmark', 'Prioritised growth roadmap', 'Executive readout'],
    highlight: false,
  },
  {
    name: 'Growth Engine',
    tag: 'Most popular',
    project: '₹3.5L', retainer: '₹2.8L',
    unit: '/ month',
    desc: 'Full-funnel execution across demand, conversion and nurturing.',
    features: ['Everything in Sprint', 'Paid search & social management', 'Landing pages & CRO', 'WhatsApp + email automation', 'Live performance dashboard', 'Bi-weekly optimisation'],
    highlight: true,
  },
  {
    name: 'Full Partnership',
    tag: 'Scale',
    project: 'Custom', retainer: 'Custom',
    unit: 'tailored',
    desc: 'An embedded growth team owning the entire pipeline and brand.',
    features: ['Everything in Growth Engine', 'Brand & content studio', 'Dedicated strategist + pod', 'Closed-loop CRM attribution', 'Quarterly board reporting', 'Priority roadmap access'],
    highlight: false,
  },
]

export function EngagementModels() {
  const [mode, setMode] = useState<'retainer' | 'project'>('retainer')

  return (
    <section id="pricing" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              Engagement models
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Pick the altitude. We handle the climb.
            </h2>

            <div className="mt-7 inline-flex items-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/[0.04] p-1 relative">
              {(['retainer', 'project'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`relative z-10 rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors ${mode === m ? 'text-black' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
                >
                  {mode === m && (
                    <motion.div
                      layoutId="engagement-mode-bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-orange-500 shadow-[0_0_18px_rgba(249,115,22,0.45)] -z-10"
                    />
                  )}
                  {m === 'retainer' ? 'Monthly retainer' : 'Project'}
                </button>
              ))}
            </div>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-3 gap-5 items-start">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative flex flex-col rounded-3xl border p-7 ${
                t.highlight
                  ? 'border-orange-500/50 bg-gradient-to-b from-orange-500/[0.08] to-transparent shadow-[0_0_40px_rgba(249,115,22,0.12)] md:-translate-y-3'
                  : 'border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03]'
              }`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
                  {t.tag}
                </span>
              )}
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{t.name}</h3>
                {!t.highlight && <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">{t.tag}</span>}
              </div>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 min-h-[40px]">{t.desc}</p>
              <div className="mt-5 flex items-end gap-2">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={mode + t.name}
                    initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white"
                  >
                    {mode === 'project' ? t.project : t.retainer}
                  </motion.span>
                </AnimatePresence>
                <span className="mb-1 text-sm text-zinc-500">{t.unit}</span>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-orange-500/15">
                      <Check className="h-3 w-3 text-orange-500" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                  t.highlight
                    ? 'bg-orange-500 text-black hover:bg-orange-400 hover:gap-3'
                    : 'border border-zinc-300 dark:border-white/15 text-zinc-900 dark:text-white hover:border-orange-500/50 hover:gap-3'
                }`}
              >
                Book a call <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-zinc-500">Indicative ranges. Final scope and commercials are tailored after the intelligence sprint.</p>
      </div>
    </section>
  )
}

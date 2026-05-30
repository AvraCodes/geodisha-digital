'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

const FAQS = [
  {
    q: 'How is GeoDisha different from a typical digital marketing agency?',
    a: 'Most agencies start with campaigns. We start with intelligence. Before any spend is scaled, we decode demand signals, perception gaps, competitive positioning and conversion behavior — then design a system around what the data actually shows. Campaigns are an output, not the starting point.',
  },
  {
    q: 'What does "intelligence-first" actually mean in practice?',
    a: 'It means every decision is tied to a signal. Which queries show real intent, which regions have demand, where the funnel leaks, which leads are serious. You get a clear answer to one question: where should you invest, how much, and why.',
  },
  {
    q: 'Which industries do you work with?',
    a: 'We work across higher education, film and entertainment, healthcare and RCM, food and beverage, and retail — plus general B2B. Buyer behavior follows patterns regardless of sector, so the model adapts while the discipline stays the same.',
  },
  {
    q: 'How quickly do we see results?',
    a: 'Engagements typically open with a 30-day intelligence and diagnostics phase, followed by a strategy roadmap and phased execution. Early signal improvements (lead quality, funnel clarity) show within weeks; compounding outcomes build across the cycle.',
  },
  {
    q: 'Do you replace our existing CRM and tools?',
    a: 'No. We connect to what you already run — Zoho, HubSpot, Salesforce, Google Ads, Meta, GA4, WhatsApp and more — and make those tools intelligent with routing, qualification logic and closed-loop attribution.',
  },
  {
    q: 'How do engagements typically begin?',
    a: 'With a structured, consultative diagnostic of your current state and opportunities, then a clear data-grounded roadmap. No blind spends, no random execution — just a system designed to make growth predictable.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-3xl mx-auto relative z-10">
        <RevealSection>
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              Questions
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Everything you might be wondering
            </h2>
          </div>
        </RevealSection>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`rounded-2xl border bg-white/50 dark:bg-white/[0.03] transition-colors ${isOpen ? 'border-orange-500/40' : 'border-zinc-200 dark:border-white/10'}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left"
                >
                  <span className={`text-base sm:text-lg font-medium transition-colors ${isOpen ? 'text-zinc-900 dark:text-white' : 'text-zinc-700 dark:text-zinc-200'}`}>
                    {f.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${isOpen ? 'bg-orange-500 text-black' : 'bg-zinc-100 dark:bg-white/5 text-zinc-500'}`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

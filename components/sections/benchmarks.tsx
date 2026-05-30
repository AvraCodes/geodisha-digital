'use client'

import { motion } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'

// Figures from public 2025–2026 benchmark reports (Brevo, WordStream/LocaliQ, MailerLite).
// "Top decile" = top-performer cohorts in those datasets; "GeoDisha target" = what we engineer toward.
const ROWS = [
  { metric: 'Email open rate', avg: 43, top: 60, goal: 'Top decile', max: 70, unit: '%' },
  { metric: 'Email click-to-open', avg: 6.8, top: 14.8, goal: 'Content-led', max: 18, unit: '%' },
  { metric: 'Automation email CTR', avg: 2.3, top: 7.4, goal: 'Behavioral', max: 10, unit: '%' },
  { metric: 'Google search CTR', avg: 6.7, top: 11, goal: 'Intent-first', max: 14, unit: '%' },
  { metric: 'Search conversion rate', avg: 3.8, top: 11, goal: 'Top quartile', max: 14, unit: '%' },
  { metric: 'Landing page conversion', avg: 2.4, top: 7, goal: 'CRO-tuned', max: 10, unit: '%' },
]

export function Benchmarks() {
  return (
    <section id="benchmarks" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <RevealSection>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-orange-500 mb-6">
              Know your benchmarks
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Average is a choice. We engineer for the top decile.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light">
              Industry averages vs. what top performers actually hit. The gap is structure, targeting and nurturing — not bigger budgets.
            </p>
          </div>
        </RevealSection>

        <div className="rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-5 sm:p-8 backdrop-blur-sm">
          <div className="hidden sm:flex items-center gap-4 pb-4 mb-5 border-b border-zinc-200 dark:border-white/10 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
            <div className="flex-1">Metric</div>
            <div className="w-[45%]">Industry average → top performers</div>
            <div className="w-20 text-right">Our aim</div>
          </div>

          <div className="space-y-6">
            {ROWS.map((r, i) => (
              <motion.div
                key={r.metric}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
              >
                <div className="flex-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">{r.metric}</div>
                <div className="w-full sm:w-[45%]">
                  <div className="relative h-7 rounded-lg bg-zinc-100 dark:bg-white/[0.04] overflow-hidden">
                    {/* avg fill */}
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-lg bg-zinc-300 dark:bg-zinc-700"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(r.avg / r.max) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {/* top fill */}
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-lg bg-gradient-to-r from-orange-500 to-amber-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(r.top / r.max) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.3, delay: 0.35 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      style={{ mixBlendMode: 'normal', opacity: 0.85 }}
                    />
                    <div className="absolute inset-0 flex items-center justify-between px-3 text-[11px] font-semibold">
                      <span className="text-zinc-600 dark:text-zinc-300">{r.avg}{r.unit} avg</span>
                      <span className="text-black/80">{r.top}{r.unit} top</span>
                    </div>
                  </div>
                </div>
                <div className="w-full sm:w-20 sm:text-right">
                  <span className="inline-block rounded-md bg-orange-500/10 px-2 py-0.5 text-[11px] font-medium text-orange-500">{r.goal}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="mt-7 text-[11px] text-zinc-400">Sources: Brevo, WordStream/LocaliQ and MailerLite 2025–2026 benchmark reports. Figures are cross-industry medians; your category may differ.</p>
        </div>
      </div>
    </section>
  )
}

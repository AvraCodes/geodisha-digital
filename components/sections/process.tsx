'use client'

import { motion } from 'framer-motion'
import { Telescope, Stethoscope, PenTool, Rocket, RefreshCw } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

const STEPS = [
  { icon: Telescope, k: '01', t: 'Discover', d: 'We map demand, intent and perception — what the market actually wants and where you stand.' },
  { icon: Stethoscope, k: '02', t: 'Diagnose', d: 'Funnel, website and competitor teardown to find exactly where growth leaks today.' },
  { icon: PenTool, k: '03', t: 'Design', d: 'A data-grounded roadmap: positioning, channels, funnel architecture and nurturing.' },
  { icon: Rocket, k: '04', t: 'Deploy', d: 'Full-funnel execution across demand, conversion and brand — live in weeks, not quarters.' },
  { icon: RefreshCw, k: '05', t: 'Optimize', d: 'Continuous experimentation against live dashboards. Compounding, not set-and-forget.' },
]

export function Process() {
  return (
    <section id="process" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <div className="max-w-2xl mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              How we work
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              A system, not a scramble
            </h2>
          </div>
        </RevealSection>

        <div className="relative">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden lg:block h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/30 bg-white dark:bg-zinc-900 shadow-sm">
                  <s.icon className="h-6 w-6 text-orange-500" />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-black">{s.k}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-zinc-900 dark:text-white">{s.t}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">{s.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

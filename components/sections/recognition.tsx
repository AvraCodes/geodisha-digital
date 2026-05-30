'use client'

import { motion } from 'framer-motion'
import { Award, Star, ShieldCheck, BadgeCheck, Trophy, Zap } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

// NOTE: partner/award badges are placeholders — only display certifications the agency has actually earned.
const BADGES = [
  { icon: BadgeCheck, title: 'Google Premier Partner', sub: 'Top 3% of Ads partners' },
  { icon: Zap, title: 'Meta Business Partner', sub: 'Performance & growth' },
  { icon: ShieldCheck, title: 'HubSpot Solutions Partner', sub: 'CRM & automation' },
  { icon: Star, title: 'Clutch 4.9 / 5', sub: 'Verified client reviews' },
  { icon: Trophy, title: 'G2 High Performer', sub: '2026' },
  { icon: Award, title: 'ISO 27001', sub: 'Data security' },
]

export function Recognition() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              Recognized &amp; certified
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Credentials that de-risk the decision
            </h2>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {BADGES.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-5 text-center transition-colors hover:border-orange-500/40"
            >
              {/* shine sweep */}
              <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-orange-500/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 ring-1 ring-orange-500/20 group-hover:bg-orange-500/20 transition-colors">
                <b.icon className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-white leading-tight">{b.title}</div>
                <div className="mt-1 text-[11px] text-zinc-500">{b.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

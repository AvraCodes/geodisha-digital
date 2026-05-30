'use client'

import { motion } from 'framer-motion'
import { Search, MousePointerClick, Share2, PenLine, MessageSquare, SlidersHorizontal, BarChart3, Sparkles } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

const CHANNELS = [
  { icon: Search, name: 'SEO', points: ['Technical + on-page', 'Topical authority', 'Local & GBP'] },
  { icon: MousePointerClick, name: 'Paid Search', points: ['Google & Microsoft Ads', 'Intent keyword strategy', 'Bid & budget control'] },
  { icon: Share2, name: 'Paid Social', points: ['Meta, LinkedIn, YouTube', 'Creative testing', 'Audience modeling'] },
  { icon: PenLine, name: 'Content', points: ['Story-led assets', 'Thought leadership', 'Video & reels'] },
  { icon: MessageSquare, name: 'Lifecycle', points: ['WhatsApp + email', 'Behavioral triggers', '10+ touchpoints'] },
  { icon: SlidersHorizontal, name: 'CRO', points: ['Landing pages', 'A/B experiments', 'Funnel teardown'] },
  { icon: BarChart3, name: 'Analytics', points: ['GA4 & dashboards', 'Attribution modeling', 'Closed-loop reporting'] },
  { icon: Sparkles, name: 'AEO', points: ['Answer-engine SEO', 'AI citation strategy', 'Schema & structure'] },
]

export function Channels() {
  return (
    <section id="channels" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              Channels we run
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Every channel, one accountable system
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light">
              No siloed vendors. The channels work off the same intelligence and report into the same dashboard.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CHANNELS.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-5 backdrop-blur-sm transition-colors hover:border-orange-500/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 ring-1 ring-orange-500/20 group-hover:bg-orange-500/20 transition-colors">
                <c.icon className="h-5 w-5 text-orange-500" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-zinc-900 dark:text-white">{c.name}</h3>
              <ul className="mt-3 space-y-1.5">
                {c.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="h-1 w-1 rounded-full bg-orange-500/60" /> {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

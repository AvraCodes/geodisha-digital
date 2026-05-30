'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Clock } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

const POSTS = [
  {
    tag: 'Guide',
    title: 'From Visibility to Conversion: Why Funnels Beat Ad Budgets',
    excerpt: 'Most teams scale spend on a broken funnel. Here is how conversion architecture changes the math.',
    read: '6 min',
    grad: 'from-orange-500/30 via-amber-500/10 to-transparent',
  },
  {
    tag: 'Playbook',
    title: 'Answer Engine Optimization: Getting Cited by AI Search',
    excerpt: 'The new battleground is the answer, not the blue link. A field guide to earning AI citations.',
    read: '8 min',
    grad: 'from-red-500/30 via-orange-500/10 to-transparent',
  },
  {
    tag: 'Case Note',
    title: 'How Structured Nurturing Lifted Conversion 2.6×',
    excerpt: 'A WhatsApp-plus-email journey across 10+ touchpoints kept a brand top-of-mind for five months.',
    read: '5 min',
    grad: 'from-amber-500/30 via-yellow-500/10 to-transparent',
  },
]

export function Insights() {
  return (
    <section id="insights" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto relative z-10">
        <RevealSection>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
                Intelligence, shared
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
                Notes from the engine room
              </h2>
            </div>
            <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-orange-500 hover:text-orange-400 transition-colors whitespace-nowrap">
              View all insights <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-3 gap-5">
          {POSTS.map((p, i) => (
            <motion.a
              href="#"
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] transition-colors hover:border-orange-500/40"
            >
              <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${p.grad} bg-zinc-100 dark:bg-zinc-900`}>
                <div className="absolute inset-0 [background-image:linear-gradient(rgba(120,120,120,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(120,120,120,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />
                <span className="absolute left-4 top-4 rounded-full bg-black/40 dark:bg-white/10 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white">
                  {p.tag}
                </span>
                <motion.div
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-black opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </motion.div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold leading-snug text-zinc-900 dark:text-white group-hover:text-orange-500 transition-colors">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  {p.excerpt}
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
                  <Clock className="h-3.5 w-3.5" /> {p.read} read
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

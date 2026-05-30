'use client'

import { motion } from 'framer-motion'
import { Check, X, Minus } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

type Cell = 'yes' | 'no' | 'partial'
const COLS = ['GeoDisha', 'Traditional agency', 'In-house team']
const ROWS: { label: string; cells: Cell[] }[] = [
  { label: 'Strategy driven by data, not templates', cells: ['yes', 'partial', 'partial'] },
  { label: 'Full-funnel (demand → conversion → brand)', cells: ['yes', 'partial', 'no'] },
  { label: 'Real-time transparent dashboards', cells: ['yes', 'no', 'partial'] },
  { label: 'Senior operators on the account', cells: ['yes', 'no', 'partial'] },
  { label: 'Automated multi-channel nurturing', cells: ['yes', 'partial', 'no'] },
  { label: 'Closed-loop attribution to revenue', cells: ['yes', 'no', 'partial'] },
  { label: 'Speed to launch', cells: ['yes', 'partial', 'no'] },
  { label: 'Cost efficiency at scale', cells: ['yes', 'partial', 'no'] },
]

function Mark({ v }: { v: Cell }) {
  if (v === 'yes') return <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15"><Check className="h-3.5 w-3.5 text-orange-500" /></span>
  if (v === 'partial') return <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-zinc-200 dark:bg-white/10"><Minus className="h-3.5 w-3.5 text-zinc-400" /></span>
  return <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-red-500/10"><X className="h-3.5 w-3.5 text-red-400" /></span>
}

export function ComparisonTable() {
  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <RevealSection>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              How we compare
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              The honest side-by-side
            </h2>
          </div>
        </RevealSection>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-sm"
        >
          {/* header */}
          <div className="grid grid-cols-[1.6fr_repeat(3,1fr)] sm:grid-cols-[2fr_repeat(3,1fr)] border-b border-zinc-200 dark:border-white/10">
            <div className="p-4" />
            {COLS.map((c, i) => (
              <div key={c} className={`p-4 text-center text-xs sm:text-sm font-bold ${i === 0 ? 'text-orange-500' : 'text-zinc-500'}`}>
                {i === 0 ? (
                  <span className="inline-flex items-center rounded-lg bg-orange-500/10 px-2.5 py-1">{c}</span>
                ) : c}
              </div>
            ))}
          </div>
          {/* rows */}
          {ROWS.map((r, ri) => (
            <div
              key={r.label}
              className={`grid grid-cols-[1.6fr_repeat(3,1fr)] sm:grid-cols-[2fr_repeat(3,1fr)] items-center ${ri % 2 ? 'bg-zinc-50/50 dark:bg-white/[0.015]' : ''}`}
            >
              <div className="p-4 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">{r.label}</div>
              {r.cells.map((cell, ci) => (
                <div key={ci} className={`p-4 ${ci === 0 ? 'bg-orange-500/[0.04]' : ''}`}><Mark v={cell} /></div>
              ))}
            </div>
          ))}
        </motion.div>
        <p className="mt-5 text-center text-[11px] text-zinc-400">Generalised comparison for illustration — individual agencies and teams vary.</p>
      </div>
    </section>
  )
}

'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, TrendingDown, ArrowUpRight, GraduationCap } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

interface Metric {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
  sub: string
  trend: 'up' | 'down'
  bar: number // 0-100 visual fill
}

const METRICS: Metric[] = [
  { value: 2.8, decimals: 1, suffix: '×', label: 'Lead Volume Growth', sub: 'vs. previous admission cycle', trend: 'up', bar: 92 },
  { value: 390, prefix: '₹', label: 'Cost Per Lead', sub: 'down 58% from ₹920', trend: 'down', bar: 42 },
  { value: 21, suffix: '%', label: 'Lead → Application', sub: 'up from 6–8% (2.6× lift)', trend: 'up', bar: 84 },
  { value: 72, suffix: '%', label: 'WhatsApp Open Rate', sub: 'vs. 38% industry average', trend: 'up', bar: 72 },
  { value: 3.7, decimals: 1, suffix: '×', label: 'Social Following', sub: '3,200 → 11,800 followers', trend: 'up', bar: 88 },
]

function Counter({ value, decimals = 0, prefix = '', suffix = '', duration = 1.8 }: {
  value: number; decimals?: number; prefix?: string; suffix?: string; duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start: number | null = null
    const step = (t: number) => {
      if (start === null) start = t
      const p = Math.min((t - start) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(eased * value)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value, duration])

  return <span ref={ref}>{prefix}{n.toFixed(decimals)}{suffix}</span>
}

export function ProofMetrics() {
  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden">
      {/* ambient */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[300px] bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealSection>
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-orange-500 mb-6">
              <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full rounded-full bg-orange-500 animate-ping" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-orange-500" /></span>
              Proven in the real world
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Numbers that move — not metrics that flatter
            </h2>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light">
              A real engagement: turning fragmented admissions campaigns into a structured growth engine.
              Same market. Same budget band. Different system.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-5 sm:p-6 transition-colors hover:border-orange-500/40"
            >
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-orange-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium ${m.trend === 'up' ? 'text-green-500 bg-green-500/10' : 'text-orange-400 bg-orange-500/10'}`}>
                  {m.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {m.trend === 'up' ? 'UP' : 'DOWN'}
                </span>
              </div>
              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white relative z-10">
                <Counter value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 relative z-10">{m.label}</div>
              <div className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-500 leading-snug relative z-10">{m.sub}</div>
              <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 relative z-10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${m.bar}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <RevealSection delay={0.2}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-2">
              <GraduationCap className="h-4 w-4 text-orange-500" />
              Case study — Sreyas Institute of Engineering &amp; Technology
            </span>
            <a href="#case-study" className="inline-flex items-center gap-1 font-medium text-orange-500 hover:text-orange-400 transition-colors">
              Read the full breakdown <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

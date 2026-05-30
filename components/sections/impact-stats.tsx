'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'

// NOTE: aggregate figures are illustrative — replace with audited totals before launch.
const STATS = [
  { value: 500, prefix: '₹', suffix: 'M+', label: 'Media spend managed', sub: 'across paid search & social' },
  { value: 480, suffix: 'K+', label: 'Qualified leads generated', sub: 'intent-first, not volume' },
  { value: 3.4, decimals: 1, suffix: '×', label: 'Average return on spend', sub: 'blended across engagements' },
  { value: 96, suffix: '%', label: 'Client retention', sub: 'partnerships, not projects' },
]

function Big({ value, decimals = 0, prefix = '', suffix = '' }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let s: number | null = null
    const step = (t: number) => {
      if (s === null) s = t
      const p = Math.min((t - s) / 2000, 1)
      setN((1 - Math.pow(1 - p, 4)) * value)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])
  return <span ref={ref}>{prefix}{n.toFixed(decimals)}{suffix}</span>
}

export function ImpactStats() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-zinc-950 px-6 py-14 sm:px-12 sm:py-20">
          {/* ambient + grid */}
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:[background-image:linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:46px_46px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
          <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-orange-500/20 blur-[80px]" />
          <div className="absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-amber-500/10 blur-[80px]" />

          <div className="relative z-10">
            <RevealSection>
              <div className="text-center mb-12 sm:mb-16">
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 dark:border-white/15 bg-orange-500/10 dark:bg-white/5 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400 mb-5">
                  By the numbers
                </span>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
                  Impact you can put on a board slide
                </h2>
              </div>
            </RevealSection>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="text-center sm:border-r sm:border-zinc-200 sm:dark:border-white/10 sm:last:border-r-0"
                >
                  <div className="text-4xl sm:text-6xl font-bold tracking-tighter bg-gradient-to-b from-zinc-900 to-zinc-500 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent">
                    <Big value={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
                  </div>
                  <div className="mt-3 text-sm font-medium text-zinc-900 dark:text-white">{s.label}</div>
                  <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-500">{s.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

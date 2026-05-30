'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Brain, Search, LayoutDashboard, MessageSquare, Plug, Sparkles, ArrowUpRight, Zap } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

function Counter({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let s: number | null = null
    const step = (t: number) => {
      if (s === null) s = t
      const p = Math.min((t - s) / 1600, 1)
      setN((1 - Math.pow(1 - p, 3)) * value)
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, value])
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>
}

function Tile({ children, wrapperClassName = '', className = '', delay = 0 }: { children: React.ReactNode; wrapperClassName?: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-6 transition-colors hover:border-orange-500/40 ${wrapperClassName}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(380px circle at var(--mx) var(--my), rgba(249,115,22,0.12), transparent 70%)' }}
      />
      <div className={`relative z-10 h-full ${className}`}>{children}</div>
    </motion.div>
  )
}

export function CapabilitiesBento() {
  return (
    <section id="capabilities" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-orange-500 mb-6">
              <Sparkles className="h-3.5 w-3.5" /> Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              One platform. Every lever of growth.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light">
              Intelligence, demand, conversion and brand — engineered as a single system, not stitched-together tools.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[150px] gap-4">
          {/* BIG hero tile 2x2 */}
          <Tile wrapperClassName="col-span-2 row-span-2" className="flex flex-col justify-between" delay={0}>
            <div className="flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/15 ring-1 ring-orange-500/25">
                <Brain className="h-6 w-6 text-orange-500" />
              </div>
              <span className="rounded-full bg-orange-500/10 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-orange-500">Core</span>
            </div>
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">AI-native growth intelligence</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
                We decode demand, intent and perception before a rupee is scaled — so every decision is backed by a signal, not a hunch.
              </p>
              {/* mini bars */}
              <div className="mt-5 flex items-end gap-1.5 h-16">
                {[40, 65, 50, 80, 60, 95, 75, 100, 85].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 rounded-t bg-gradient-to-t from-orange-500/40 to-orange-500"
                  />
                ))}
              </div>
            </div>
          </Tile>

          {/* stat tile */}
          <Tile delay={0.05} className="flex flex-col justify-between">
            <Search className="h-6 w-6 text-orange-500" />
            <div>
              <div className="text-3xl font-bold text-zinc-900 dark:text-white"><Counter value={94} suffix="%" /></div>
              <p className="text-xs text-zinc-500">Forecast confidence before spend</p>
            </div>
          </Tile>

          {/* AEO tile */}
          <Tile delay={0.1} className="flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <Sparkles className="h-6 w-6 text-orange-500" />
              <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[9px] font-mono uppercase text-green-500">New</span>
            </div>
            <div>
              <h4 className="text-base font-bold text-zinc-900 dark:text-white">Answer Engine Optimization</h4>
              <p className="text-xs text-zinc-500">Get cited by AI search, not just ranked.</p>
            </div>
          </Tile>

          {/* wide integrations 2x1 */}
          <Tile wrapperClassName="col-span-2" className="flex flex-col justify-between" delay={0.15}>
            <div className="flex items-center gap-2">
              <Plug className="h-5 w-5 text-orange-500" />
              <h4 className="text-base font-bold text-zinc-900 dark:text-white">Connects to your stack</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Google Ads', 'Meta', 'GA4', 'HubSpot', 'Salesforce', 'Zoho', 'WhatsApp'].map((t) => (
                <span key={t} className="rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-800/60 px-2.5 py-1 text-[11px] text-zinc-600 dark:text-zinc-300">{t}</span>
              ))}
            </div>
          </Tile>

          {/* dashboards */}
          <Tile delay={0.2} className="flex flex-col justify-between">
            <LayoutDashboard className="h-6 w-6 text-orange-500" />
            <div>
              <h4 className="text-base font-bold text-zinc-900 dark:text-white">Live dashboards</h4>
              <p className="text-xs text-zinc-500">Real-time, not monthly PPTs.</p>
            </div>
          </Tile>

          {/* automation */}
          <Tile delay={0.25} className="flex flex-col justify-between">
            <MessageSquare className="h-6 w-6 text-orange-500" />
            <div>
              <h4 className="text-base font-bold text-zinc-900 dark:text-white">WhatsApp + Email</h4>
              <p className="text-xs text-zinc-500">10+ touchpoint nurturing journeys.</p>
            </div>
          </Tile>

          {/* CTA wide 2x1 */}
          <Tile wrapperClassName="col-span-2 bg-gradient-to-br from-orange-500/10 to-transparent" className="flex items-center justify-between" delay={0.3}>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-black">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-base font-bold text-zinc-900 dark:text-white">See it on your funnel</h4>
                <p className="text-xs text-zinc-500">Book a 30-minute intelligence teardown.</p>
              </div>
            </div>
            <a href="#contact" className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black transition-transform group-hover:scale-110">
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </Tile>
        </div>
      </div>
    </section>
  )
}

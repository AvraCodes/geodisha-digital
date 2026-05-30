'use client'

import { motion } from 'framer-motion'
import { Plug, Workflow } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

interface Tool { name: string; short: string; tint: string }

const TOOLS: Tool[] = [
  { name: 'Google Ads', short: 'GA', tint: 'from-blue-500/20 to-blue-500/0' },
  { name: 'Meta Ads', short: 'M', tint: 'from-sky-500/20 to-sky-500/0' },
  { name: 'Analytics 4', short: 'G4', tint: 'from-amber-500/20 to-amber-500/0' },
  { name: 'Search Console', short: 'SC', tint: 'from-green-500/20 to-green-500/0' },
  { name: 'HubSpot', short: 'HS', tint: 'from-orange-500/20 to-orange-500/0' },
  { name: 'Salesforce', short: 'SF', tint: 'from-cyan-500/20 to-cyan-500/0' },
  { name: 'Zoho CRM', short: 'Z', tint: 'from-red-500/20 to-red-500/0' },
  { name: 'WhatsApp', short: 'WA', tint: 'from-emerald-500/20 to-emerald-500/0' },
  { name: 'Mailchimp', short: 'MC', tint: 'from-yellow-500/20 to-yellow-500/0' },
  { name: 'Zapier', short: 'Zp', tint: 'from-orange-600/20 to-orange-600/0' },
  { name: 'Looker Studio', short: 'LS', tint: 'from-indigo-500/20 to-indigo-500/0' },
  { name: 'Webflow', short: 'Wf', tint: 'from-violet-500/20 to-violet-500/0' },
]

export function Integrations() {
  return (
    <section className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <RevealSection direction="right">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              <Plug className="h-3.5 w-3.5 text-orange-500" /> Works with your stack
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              We don&apos;t replace your tools. We make them intelligent.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light max-w-lg">
              Your CRM, ad platforms, analytics and automation already hold the signals.
              GeoDisha connects them into one decision layer — so data, decisions and outcomes finally talk to each other.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-200">
                <Workflow className="h-4 w-4 text-orange-500" /> Bidirectional CRM routing
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-200">
                Closed-loop attribution
              </span>
            </div>
          </RevealSection>

          {/* Tool grid */}
          <div className="relative">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-orange-500/10 rounded-full blur-[90px] pointer-events-none" />
            <div className="grid grid-cols-3 gap-3 sm:gap-4 relative z-10">
              {TOOLS.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -5 }}
                  className={`group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-zinc-200 dark:border-white/10 bg-gradient-to-br ${t.tint} bg-white/60 dark:bg-white/[0.03] p-3 transition-colors hover:border-orange-500/40`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white dark:bg-zinc-800 font-mono text-sm font-bold text-zinc-700 dark:text-zinc-200 shadow-sm ring-1 ring-black/5 dark:ring-white/10 group-hover:scale-110 transition-transform">
                    {t.short}
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-center text-zinc-500 dark:text-zinc-400 leading-tight">{t.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* marquee strip */}
        <RevealSection delay={0.15}>
          <div className="mt-14 sm:mt-20 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="flex animate-marquee gap-12 whitespace-nowrap text-sm font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-600">
              {[...TOOLS, ...TOOLS].map((t, i) => (
                <span key={i} className="flex items-center gap-3">
                  <span className="h-1 w-1 rounded-full bg-orange-500/60" /> {t.name}
                </span>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

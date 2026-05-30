'use client'

import { motion } from 'framer-motion'
import { Linkedin, Twitter } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

// NOTE: names are placeholders — swap for real team members and photos before launch.
const TEAM = [
  { name: 'Aditya Rao', role: 'Founder & CEO', bio: 'Built growth systems for 40+ brands before founding GeoDisha.', grad: 'from-orange-500 to-amber-400', initials: 'AR' },
  { name: 'Meera Nair', role: 'Head of Growth Intelligence', bio: 'Turns messy signal into demand and intent models.', grad: 'from-rose-500 to-orange-400', initials: 'MN' },
  { name: 'Rohan Shetty', role: 'Head of Performance', bio: 'Paid media operator obsessed with CAC and pipeline.', grad: 'from-amber-500 to-yellow-400', initials: 'RS' },
  { name: 'Priya Menon', role: 'Head of Brand & Content', bio: 'Builds narratives that make trust compound.', grad: 'from-orange-600 to-red-400', initials: 'PM' },
]

export function Team() {
  return (
    <section id="team" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-600 dark:text-zinc-300 mb-6">
              The team
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Operators, not account managers
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light">
              A senior, cross-functional team that has actually run the campaigns, built the funnels and owned the numbers.
            </p>
          </div>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-6 transition-colors hover:border-orange-500/40"
            >
              <div className={`relative mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${m.grad} text-xl font-bold text-white shadow-lg`}>
                {m.initials}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">{m.name}</h3>
              <p className="text-sm font-medium text-orange-500">{m.role}</p>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">{m.bio}</p>
              <div className="mt-4 flex gap-2 opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 dark:bg-white/5 text-zinc-500 hover:text-orange-500 transition-colors cursor-pointer"><Linkedin className="h-4 w-4" /></span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 dark:bg-white/5 text-zinc-500 hover:text-orange-500 transition-colors cursor-pointer"><Twitter className="h-4 w-4" /></span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

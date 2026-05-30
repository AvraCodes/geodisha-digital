'use client'

import { motion } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'

// NOTE: placeholder wordmarks — replace with real, approved client logos before launch.
const ROW_A = ['Sreyas Institute', 'NorthBridge', 'Auralis Health', 'CineNova', 'Verdant Retail', 'Lumen Labs', 'Patil Group']
const ROW_B = ['Kular Estates', 'BluePeak RCM', 'Saffron & Co', 'EdgeWorks', 'Meridian', 'Tendyne', 'Olive Hospitality']

function Wordmark({ name, i }: { name: string; i: number }) {
  const styles = [
    'font-bold tracking-tight',
    'font-light tracking-[0.18em] uppercase text-sm',
    'font-serif italic',
    'font-mono uppercase text-sm tracking-wider',
    'font-extrabold',
  ]
  return (
    <span className={`shrink-0 px-7 text-zinc-400 dark:text-zinc-500 transition-colors duration-300 hover:text-orange-500 ${styles[i % styles.length]} text-lg`}>
      {name}
    </span>
  )
}

export function Clients() {
  return (
    <section className="relative py-12 sm:py-16 border-y border-zinc-200/60 dark:border-white/5 bg-white/30 dark:bg-white/[0.015]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <p className="text-center text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-500 mb-10">
            Trusted by ambitious teams across <span className="text-orange-500">6 industries</span>
          </p>
        </RevealSection>

        <div className="space-y-5">
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="flex w-max animate-marquee items-center">
              {[...ROW_A, ...ROW_A].map((n, i) => <Wordmark key={`a${i}`} name={n} i={i} />)}
            </div>
          </div>
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
            <div className="flex w-max animate-marquee items-center [animation-direction:reverse] [animation-duration:32s]">
              {[...ROW_B, ...ROW_B].map((n, i) => <Wordmark key={`b${i}`} name={n} i={i + 2} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

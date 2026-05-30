'use client'

import { RevealSection } from '@/components/animations/reveal-section'

// NOTE: placeholder publication names — replace with real, verifiable press mentions.
const PRESS = ['YourStory', 'Inc42', 'The Economic Times', 'Forbes India', 'Mint', 'BusinessLine', 'Entrackr']

export function Press() {
  return (
    <section className="relative py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <p className="text-center text-[11px] font-mono uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-600 mb-7">
            As featured in
          </p>
        </RevealSection>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-marquee items-center [animation-duration:38s]">
            {[...PRESS, ...PRESS].map((p, i) => (
              <span key={i} className="shrink-0 px-8 text-lg font-semibold tracking-tight text-zinc-400/80 dark:text-zinc-500 transition-colors hover:text-zinc-700 dark:hover:text-zinc-300">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

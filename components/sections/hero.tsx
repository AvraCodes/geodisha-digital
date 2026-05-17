'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { Circle } from 'lucide-react'
import { HoverButton } from '@/components/ui/hover-button'
import { TextHoverEffect } from '@/components/ui/text-hover-effect'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      delay: 0.5 + i * 0.2,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
}

export function Hero() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const y      = useTransform(scrollYProgress, [0, 0.4], ['0%', '12%'])

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-transparent pt-16">

      {/* ── hero content ─────────────────────────────────────── */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 container mx-auto px-4 md:px-6"
      >
        <div className="max-w-6xl mx-auto text-center">

          {/* badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 md:mb-12"
          >
            <Circle className="h-2 w-2 fill-orange-500/80 text-orange-500/80" />
            <span className="text-sm text-white/60 tracking-wide">
              Intelligence-Led Growth Systems
            </span>
          </motion.div>

          {/* headline */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-2 tracking-tight leading-[1.1]">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80">
                Most organizations don&apos;t struggle with marketing.
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-300 via-amber-200 to-orange-300">
                They struggle with
              </span>
            </h1>
            <div className="h-[6rem] sm:h-[10rem] md:h-[14rem] lg:h-[18rem] w-full -mt-2 sm:-mt-4 md:-mt-6 select-none">
              <TextHoverEffect text="PREDICTABILITY" />
            </div>
          </motion.div>

          {/* subhead */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <p className="text-base sm:text-lg md:text-xl text-white/40 mb-4 leading-relaxed font-light tracking-wide max-w-3xl mx-auto px-4">
              GeoDisha Digital is an analytics-backed growth partner that helps organizations
              design intelligence-led branding and demand systems—so visibility turns into
              credibility, and interest turns into outcomes.
            </p>
          </motion.div>

          {/* secondary line */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <p className="text-sm sm:text-base text-white/25 mb-10 md:mb-14 font-light max-w-2xl mx-auto">
              We don&apos;t run campaigns in isolation.{' '}
              <span className="text-white/50 font-medium">We build systems that make growth predictable.</span>
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <a href="#solutions">
              <HoverButton className="bg-orange-500/20 text-orange-500 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_35px_rgba(249,115,22,0.55)]">
                See How It Works
              </HoverButton>
            </a>
            <a href="#approach">
              <HoverButton className="bg-white/5 text-white/70 border border-white/10 hover:border-white/20">
                Explore Our Approach
              </HoverButton>
            </a>
          </motion.div>

          {/* trust strip */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-20 pt-10 border-t border-white/[0.06]"
          >
            <p className="text-[10px] font-mono text-white/20 tracking-[0.25em] uppercase mb-6">
              Analytics-First Digital Marketing
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {['Universities & Education', 'Healthcare', 'Professional Services', 'Trust-Led Businesses'].map((s, i) => (
                <motion.span
                  key={s}
                  className="text-xs text-white/25 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 + i * 0.1 }}
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  )
}

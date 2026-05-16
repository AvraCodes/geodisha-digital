'use client'

import { motion } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { GlassButton } from '@/components/ui/glass-button'

export function FinalCTA() {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <RevealSection>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8 text-balance">
            Build a Growth System That Thinks Before It Acts
          </h2>
        </RevealSection>

        <RevealSection delay={0.1}>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            Let's explore how intelligence can transform your growth trajectory.
          </p>
        </RevealSection>

        <RevealSection delay={0.2}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              viewport={{ once: true }}
            >
              <GlassButton size="lg" className="bg-orange-500/20 text-orange-500 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_35px_rgba(249,115,22,0.55)]">
                Request an Intelligence Preview
              </GlassButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <GlassButton size="lg" className="bg-white/5 text-white/70 border border-white/10 hover:border-white/20">
                Schedule a Conversation
              </GlassButton>
            </motion.div>
          </div>
        </RevealSection>
      </div>
    </section>
  )
}

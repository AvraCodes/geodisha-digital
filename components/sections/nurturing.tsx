'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

interface NurturingProps {
  vertical?: VerticalType
}

export function Nurturing({ vertical = 'general' }: NurturingProps) {
  const stages = [
    'Anonymous Visitor',
    'Known Lead',
    'Engaged Lead',
    'Sales-Ready Opportunity',
    'Customer / Lost'
  ]

  const channels = [
    { name: 'Website', role: 'Primary intent and qualification layer' },
    { name: 'Content', role: 'Answers sales questions in advance' },
    { name: 'SEO', role: 'Long-cycle education and informed demand' },
    { name: 'Paid Media', role: 'Accelerates proven intent' },
    { name: 'Automation', role: 'Signal collection—not noise' }
  ]

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            How We Think About Leads & Nurturing
          </h2>
          <h3 className="text-2xl font-semibold text-orange-400 mb-8">
            Nurturing Is Not Communication. It&apos;s Qualification.
          </h3>
        </RevealSection>

        <RevealSection delay={0.1}>
          <TiltCard className="mb-12 p-8 border border-white/10 rounded-lg backdrop-blur-md bg-black/20">
            <p className="text-base text-zinc-300 leading-relaxed mb-6 font-light">
              GeoDisha treats marketing as a pre-sales intelligence system. We observe:
            </p>
            <ul className="space-y-3 mb-8">
              {['What prospects explore', 'How deeply they engage', 'Whether intent builds over time', 'Which actions signal readiness'].map((item, i) => (
                <li key={i} className="flex gap-3 text-zinc-300 font-light">
                  <span className="text-orange-500 font-semibold">•</span> {item}
                </li>
              ))}
            </ul>
            <p className="text-lg font-medium text-orange-400 pt-6 border-t border-white/5">
              Sales is activated only when behavior proves intent—not when a form is filled.
            </p>
          </TiltCard>
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-12">
          <RevealSection delay={0.15}>
            <div>
              <h3 className="text-xl font-bold text-white mb-6 tracking-wide">
                A Single, Controlled Lifecycle
              </h3>
              <p className="text-sm text-zinc-400 mb-6 font-light">
                Every prospect moves through one system:
              </p>
              <div className="space-y-3">
                {stages.map((stage, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-orange-400 font-bold">{index + 1}</span>
                    </div>
                    <span className="text-zinc-300 font-light text-sm sm:text-base">{stage}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-sm text-zinc-400 mt-8 font-semibold uppercase tracking-wider">
                Each stage has:
              </p>
              <ul className="space-y-2 mt-3">
                {['Defined entry conditions', 'Expected behavior', 'Measurement logic'].map((item, i) => (
                  <li key={i} className="text-sm text-zinc-300 flex gap-2 font-light">
                    <span className="text-orange-500 font-semibold">•</span> {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-zinc-500 mt-6 pt-6 border-t border-white/5 font-light">
                No forced jumps. No assumption-based scoring.
              </p>
            </div>
          </RevealSection>

          <RevealSection delay={0.2}>
            <div>
              <h3 className="text-xl font-bold text-white mb-6 tracking-wide">
                Channel Strategy (Purpose-Driven)
              </h3>
              <p className="text-sm text-zinc-400 mb-6 font-light">
                Each channel has a clear, performance-driven role:
              </p>
              <div className="space-y-4">
                {channels.map((channel, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    viewport={{ once: true }}
                  >
                    <TiltCard className="p-4 border border-white/10 rounded-lg backdrop-blur-md bg-black/20 h-full">
                      <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">{channel.name}</h4>
                      <p className="text-xs sm:text-sm text-zinc-400 font-light">{channel.role}</p>
                    </TiltCard>
                  </motion.div>
                ))}
              </div>
              <p className="text-xs text-zinc-500 mt-8 pt-6 border-t border-white/5 font-light">
                No channel is scaled without clear evidence of intent.
              </p>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  )
}

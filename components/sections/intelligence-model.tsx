'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { modelContent } from '@/lib/verticals/content'

interface IntelligenceModelProps {
  vertical?: VerticalType
}

export function IntelligenceModel({ vertical = 'general' }: IntelligenceModelProps) {
  const current = modelContent[vertical]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="intelligence-model" className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          <AnimatePresence>
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance">
                {current.title}
              </h2>
              <p className="text-lg text-orange-400 mb-12">
                {current.sub}
              </p>
              <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-light mb-12 max-w-3xl">
                {current.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <AnimatePresence>
            <motion.div 
              key={vertical} 
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.layers.map((layer, index) => (
                <motion.div
                  key={layer.number}
                  variants={itemVariants}
                >
                  <TiltCard className="border border-zinc-200 dark:border-white/10 rounded-xl p-8 backdrop-blur-md bg-white/40 dark:bg-black/20 hover:bg-zinc-200/50 dark:hover:bg-black/30 transition-colors h-full">
                    <div className="flex gap-4 mb-6">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                        <span className="text-orange-400 font-bold text-lg">{layer.number}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white tracking-wide pt-1.5">{layer.title}</h3>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
                          What we analyze
                        </h4>
                        <ul className="space-y-2">
                          {layer.analyze.map((item, i) => (
                            <li key={i} className="text-sm text-zinc-700 dark:text-zinc-300 flex gap-2 font-light">
                              <span className="text-orange-500 font-medium">•</span> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-t sm:border-t-0 sm:border-l border-zinc-200 dark:border-white/5 pt-4 sm:pt-0 sm:pl-6">
                        <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
                          Strategic Outcome
                        </h4>
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-light">
                          {layer.outcome}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

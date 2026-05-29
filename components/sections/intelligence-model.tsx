'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'
import { ChevronDown } from 'lucide-react'

import type { VerticalType } from '@/lib/types'
import { modelContent } from '@/lib/verticals/content'

interface IntelligenceModelProps {
  vertical?: VerticalType
}

export function IntelligenceModel({ vertical = 'general' }: IntelligenceModelProps) {
  const current = modelContent[vertical]
  const [activeLayer, setActiveLayer] = useState(0)

  const toggleLayer = (index: number) => {
    setActiveLayer(index === activeLayer ? -1 : index)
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
              <p className="text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-light mb-8 max-w-3xl">
                {current.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        {/* Layer progress indicator */}
        <div className="flex items-center gap-3 mb-8">
          {current.layers.map((_, index) => (
            <button
              key={index}
              onClick={() => toggleLayer(index)}
              className={`h-1 flex-1 rounded-full transition-all duration-500 cursor-pointer ${
                index === activeLayer
                  ? 'bg-orange-500'
                  : index < activeLayer
                    ? 'bg-orange-500/30'
                    : 'bg-zinc-200 dark:bg-zinc-800'
              }`}
            />
          ))}
          <span className="text-[10px] font-mono text-zinc-500 ml-2 tracking-wider flex-shrink-0">
            {activeLayer >= 0 ? `LAYER ${activeLayer + 1}` : '—'} / {current.layers.length}
          </span>
        </div>

        <div className="space-y-4">
          <AnimatePresence>
            <motion.div 
              key={vertical} 
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.layers.map((layer, index) => {
                const isActive = index === activeLayer
                return (
                  <motion.div
                    key={layer.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TiltCard className={`border rounded-xl backdrop-blur-md transition-all duration-300 overflow-hidden ${
                      isActive
                        ? 'border-orange-500/30 bg-white/50 dark:bg-black/30 shadow-[0_0_30px_rgba(249,115,22,0.06)]'
                        : 'border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/20 hover:bg-zinc-200/50 dark:hover:bg-black/30'
                    }`}>
                      <button
                        onClick={() => toggleLayer(index)}
                        onMouseEnter={() => setActiveLayer(index)}
                        className="flex items-center gap-4 w-full p-6 sm:p-8 text-left"
                      >
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
                          isActive
                            ? 'bg-orange-500 text-black'
                            : 'bg-orange-500/10 border border-orange-500/30 text-orange-400'
                        }`}>
                          <span className="font-bold text-lg">{layer.number}</span>
                        </div>
                        <h3 className={`text-xl font-bold tracking-wide flex-1 transition-colors ${
                          isActive ? 'text-orange-500' : 'text-zinc-900 dark:text-white'
                        }`}>{layer.title}</h3>
                        <motion.div
                          animate={{ rotate: isActive ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className={`w-5 h-5 transition-colors ${
                            isActive ? 'text-orange-400' : 'text-zinc-400'
                          }`} />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                              <div className="grid sm:grid-cols-2 gap-6 border-t border-zinc-200 dark:border-white/5 pt-6">
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
                                    What we analyze
                                  </h4>
                                  <ul className="space-y-2">
                                    {layer.analyze.map((item, i) => (
                                      <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.06 }}
                                        className="text-sm text-zinc-700 dark:text-zinc-300 flex gap-2 font-light"
                                      >
                                        <span className="text-orange-500 font-medium">•</span> {item}
                                      </motion.li>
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
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}


'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { SkewCard } from '@/components/ui/skew-card'
import { TiltCard } from '@/components/ui/tilt-card'

import type { VerticalType } from '@/lib/types'
import { servicesContent } from '@/lib/verticals/content'

interface ServicesProps {
  vertical?: VerticalType
}

export function Services({ vertical = 'general' }: ServicesProps) {
  const current = servicesContent[vertical]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants: any = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="services" className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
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
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <motion.div
          className="grid sm:grid-cols-2 gap-x-12 gap-y-16 md:gap-x-16 md:gap-y-20 mb-10 pt-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <AnimatePresence>
            <motion.div
              key={vertical}
              className="grid sm:grid-cols-2 gap-x-12 gap-y-16 md:gap-x-16 md:gap-y-20 col-span-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.services.map((service, index) => {
                const gradients = [
                  { from: '#ffa200', to: '#ff5100' }, // Vivid Amber-Orange to intense Electric Orange
                  { from: '#ff6c00', to: '#ff9c00' }, // Bright Copper-Orange to Gold-Orange
                  { from: '#ffa500', to: '#ffc000' }, // Pure Orange to bright Yellow-Gold
                  { from: '#ff5100', to: '#ffa500' }  // Intense Electric Orange to Pure Orange
                ];
                const gradient = gradients[index % gradients.length];
                
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <SkewCard 
                      title={service.category}
                      gradientFrom={gradient.from}
                      gradientTo={gradient.to}
                    >
                      <ul className="space-y-5">
                        {service.items.map((item, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <span className="text-orange-500 group-hover:text-zinc-950 dark:group-hover:text-zinc-950 transition-colors duration-300 flex-shrink-0 mt-1">•</span>
                            <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-zinc-950 font-medium transition-colors duration-300 leading-relaxed">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </SkewCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <RevealSection delay={0.3}>
          <AnimatePresence>
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="p-8 text-center border border-zinc-200 dark:border-white/10 backdrop-blur-md bg-white/40 dark:bg-black/20">
                <p className="text-lg text-zinc-900 dark:text-white font-medium">
                  {current.bottom}
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

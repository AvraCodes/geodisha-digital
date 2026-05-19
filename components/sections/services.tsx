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
          <AnimatePresence mode="wait">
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
          className="grid sm:grid-cols-2 gap-x-16 gap-y-24 mb-16 pt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              className="grid sm:grid-cols-2 gap-x-16 gap-y-24 col-span-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.services.map((service, index) => {
                const gradients = [
                  { from: '#ffbc00', to: '#ff4500' },
                  { from: '#ff4500', to: '#dc143c' },
                  { from: '#ff8c00', to: '#ffbc00' },
                  { from: '#dc143c', to: '#ff8c00' }
                ];
                const gradient = gradients[index % gradients.length];
                
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <SkewCard 
                      title={service.category}
                      gradientFrom={gradient.from}
                      gradientTo={gradient.to}
                    >
                      <ul className="space-y-4">
                        {service.items.map((item, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-orange-500 flex-shrink-0 mt-1">•</span>
                            <span className="text-sm text-zinc-300 leading-relaxed font-light">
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
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="p-8 text-center border-white/10 backdrop-blur-md bg-black/20">
                <p className="text-lg text-white font-medium">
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

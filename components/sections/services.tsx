'use client'

import { motion, type Variants } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { SkewCard } from '@/components/ui/skew-card'
import { TiltCard } from '@/components/ui/tilt-card'

export function Services() {
  const services = [
    {
      category: 'Intelligence & Strategy',
      items: [
        'Market and demand intelligence reports',
        'Competitive and perception benchmarking',
        'Funnel and lifecycle diagnostics'
      ]
    },
    {
      category: 'Branding & Reputation',
      items: [
        'Brand positioning and messaging systems',
        'Leadership and institutional visibility',
        'Content and social ecosystems'
      ]
    },
    {
      category: 'Growth & Demand Generation',
      items: [
        'Paid media strategy and execution',
        'Landing pages and microsites',
        'Lead nurturing and automation journeys'
      ]
    },
    {
      category: 'Conversion & Sales Enablement',
      items: [
        'CRM integration (Zoho, HubSpot, Salesforce)',
        'Funnel reporting and optimization',
        'Sales and counselor dashboards'
      ]
    }
  ]

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden">
      
      <div className="max-w-7xl mx-auto relative z-10">
        <RevealSection>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance">
            What We Actually Do
          </h2>
          <p className="text-lg text-muted-foreground mb-12">
            What We Do (And Where It Fits)
          </p>
        </RevealSection>

        <motion.div
          className="grid sm:grid-cols-2 gap-x-16 gap-y-32 mb-16 pt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {services.map((service, index) => {
            const gradients = [
              { from: '#ffbc00', to: '#ff4500' }, // Yellow to Orange-Red
              { from: '#ff4500', to: '#dc143c' }, // Orange-Red to Crimson
              { from: '#ff8c00', to: '#ffbc00' }, // Dark Orange to Yellow
              { from: '#dc143c', to: '#ff8c00' }  // Crimson to Dark Orange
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
                        <span className="text-primary flex-shrink-0 mt-1">•</span>
                        <span className="text-sm text-foreground/80 leading-relaxed font-light">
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

        <RevealSection delay={0.4}>
          <TiltCard className="p-8 text-center border-white/10 backdrop-blur-md bg-black/20">
            <p className="text-lg text-foreground font-medium">
              We don&apos;t replace tools.{' '}
              <span className="text-primary">We make them intelligent.</span>
            </p>
          </TiltCard>
        </RevealSection>
      </div>
    </section>
  )
}

'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { VerticalType } from '@/lib/types'
import { mockupSectionContent } from '@/lib/verticals/content'
import { DashboardMockup } from '@/components/ui/dashboard-mockup'

interface SectionWithMockupProps {
  vertical?: VerticalType
  reverseLayout?: boolean
}

export function SectionWithMockup({
  vertical = 'general',
  reverseLayout = false,
}: SectionWithMockupProps) {
  const current = mockupSectionContent[vertical]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      }
    },
  }

  const itemVariants: any = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  }

  const layoutClasses = reverseLayout
    ? 'md:grid-cols-2 md:grid-flow-col-dense'
    : 'md:grid-cols-2'

  const textOrderClass = reverseLayout ? 'md:col-start-2' : ''
  const imageOrderClass = reverseLayout ? 'md:col-start-1' : ''

  return (
    <section className="relative py-10 sm:py-14 md:py-28 bg-zinc-50/50 dark:bg-black/40 overflow-hidden border-t border-zinc-200 dark:border-white/5 z-10">
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container max-w-7xl w-full px-6 md:px-10 relative z-10 mx-auto">
        <motion.div
          className={`grid grid-cols-1 gap-10 md:gap-12 w-full items-center ${layoutClasses}`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Text Content */}
          <motion.div
            className={`flex flex-col items-start gap-6 mt-10 md:mt-0 max-w-[540px] mx-auto md:mx-0 ${textOrderClass}`}
            variants={itemVariants}
          >
            <div className="space-y-3">
              <span className="text-orange-400 font-mono text-xs tracking-widest uppercase">
                {current.subtitle}
              </span>
              <AnimatePresence>
                <motion.h2 
                  key={vertical}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="text-zinc-900 dark:text-white text-3xl sm:text-[40px] font-bold leading-tight md:leading-[52px]"
                >
                  {current.title}
                </motion.h2>
              </AnimatePresence>
            </div>

            <AnimatePresence>
              <motion.p 
                key={vertical}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed font-light"
              >
                {current.desc}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* App Mockup / Image Content */}
          <motion.div
            className={`relative mt-10 md:mt-0 mx-auto ${imageOrderClass} w-full max-w-[340px] md:max-w-[520px]`}
            variants={itemVariants}
          >
            
            {/* Decorative Background Element (Parallax abstract layer) */}
            <motion.div
              className="absolute w-[320px] h-[320px] md:w-[480px] md:h-[480px] bg-zinc-100 dark:bg-zinc-950/80 rounded-[32px] z-0 border border-zinc-200 dark:border-white/5 shadow-2xl overflow-hidden"
              style={{
                top: reverseLayout ? 'auto' : '15%',
                bottom: reverseLayout ? '15%' : 'auto',
                left: reverseLayout ? 'auto' : '-15%',
                right: reverseLayout ? '-15%' : 'auto',
                transform: reverseLayout ? 'translate(0, 0)' : 'translateY(10%)',
                filter: 'blur(1px)'
              }}
              initial={{ y: 0 }}
              whileInView={{ y: reverseLayout ? -15 : -25 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.5 }}
            >
              {/* Futuristic Map/Network SVG placeholder for deep high-fidelity context */}
              <div className="absolute inset-0 bg-[radial-gradient(#1f1f2e_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-purple-500/10" />
              
              <svg className="w-full h-full text-zinc-800/25 p-12" viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.5" />
                <path d="M10 50H90M50 10V90" stroke="currentColor" strokeWidth="0.25" />
                <path d="M25 25L75 75M75 25L25 75" stroke="currentColor" strokeWidth="0.25" strokeDasharray="1 3" />
              </svg>
            </motion.div>

            {/* Main Interactive Mockup Card */}
            <motion.div
              className="relative w-full h-[320px] md:h-[460px] bg-white/90 dark:bg-black/60 rounded-[24px] border border-zinc-200 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 overflow-hidden"
              initial={{ y: 0 }}
              whileInView={{ y: reverseLayout ? 15 : 25 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              {/* High-Fidelity Interactive Dashboard Command Center */}
              <div className="w-full h-full rounded-[24px] overflow-hidden">
                <DashboardMockup />
              </div>
            </motion.div>

          </motion.div>
        </motion.div>
      </div>

      {/* Decorative bottom gradient divider */}
      <div
        className="absolute w-full h-px bottom-0 left-0 z-0"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 100%)',
        }}
      />
    </section>
  )
}
export default SectionWithMockup

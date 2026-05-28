'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ContainerScroll } from '@/components/ui/container-scroll'
import { DashboardMockup } from '@/components/ui/dashboard-mockup'

import type { VerticalType } from '@/lib/types'
import { previewContent } from '@/lib/verticals/content'

interface PlatformPreviewProps {
  vertical?: VerticalType
}

export function PlatformPreview({ vertical = 'general' }: PlatformPreviewProps) {
  const current = previewContent[vertical]

  return (
    <section className="relative bg-transparent overflow-hidden">
      {/* ambient glow behind the card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <ContainerScroll
        titleComponent={
          <div className="mb-4 sm:mb-8">
            <AnimatePresence>
              <motion.div
                key={vertical}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-orange-400 bg-orange-500/10 rounded-full border border-orange-500/20 mb-4 sm:mb-6">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                  {current.badge}
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white text-balance leading-tight mt-2 sm:mt-4">
                  {current.title.split(' backed by ')[0]} backed by{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400" style={{ textShadow: '0 0 30px rgba(249,115,22,0.15)' }}>
                    {current.title.split(' backed by ')[1]}
                  </span>
                </h2>
                <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">
                  {current.desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        }
      >
        <DashboardMockup />
      </ContainerScroll>
    </section>
  )
}

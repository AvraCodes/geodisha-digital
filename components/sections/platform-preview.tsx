'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ContainerScroll } from '@/components/ui/container-scroll'
import { DashboardMockup } from '@/components/ui/dashboard-mockup'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const previewContent = {
  general: {
    badge: 'Intelligence Command',
    title: 'Every decision backed by real intelligence',
    desc: 'One unified system connecting demand signals, lead behavior, channel performance, and conversion outcomes—in real time.'
  },
  education: {
    badge: 'Admissions Control Center',
    title: 'Every admission backed by real intelligence',
    desc: 'One unified command dashboard connecting program demand mapping, applicant lifecycle qualification, and counseling team readiness—in real time.'
  },
  film: {
    badge: 'Cinematic Velocity Monitor',
    title: 'Opening weekend velocity backed by live sentiment',
    desc: 'Live diagnostics for directors & producers tracking trailer velocity, regional audience heatmaps, and spend efficiency—without PPT decks.'
  },
  rcm: {
    badge: 'RCM Diagnostics Suite',
    title: 'Practice acquisition backed by behavioral analytics',
    desc: 'Pre-sales diagnostic system verifying billing practice size, practitioner commercial intent, and closed-loop Zoho/HubSpot pipeline growth.'
  },
  fnb: {
    badge: 'F&B Order Engine',
    title: 'Local food orders backed by radius discovery',
    desc: 'Unified local performance dashboard mapping Google Business Profile actions, peak-hour ad conversions, and repeat customer ordering loops.'
  },
  retail: {
    badge: 'Omnichannel Conversion Command',
    title: 'Checkout transactions backed by location intelligence',
    desc: 'Omnichannel conversion-first metrics displaying e-commerce checkout velocities, geofenced store visits, and ad ROAS mapping—in real time.'
  }
}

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
          <div className="mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={vertical}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-orange-400 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                  {current.badge}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance leading-tight mt-4">
                  {current.title.split(' backed by ')[0]} backed by{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400" style={{ textShadow: '0 0 30px rgba(249,115,22,0.15)' }}>
                    {current.title.split(' backed by ')[1]}
                  </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">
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

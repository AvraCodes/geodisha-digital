'use client'

import { ContainerScroll } from '@/components/ui/container-scroll'
import { DashboardMockup } from '@/components/ui/dashboard-mockup'

export function PlatformPreview() {
  return (
    <section className="relative bg-transparent overflow-hidden">
      {/* ambient glow behind the card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

      <ContainerScroll
        titleComponent={
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium text-primary bg-primary/10 rounded-full border border-primary/20 mb-6">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              Intelligence Command
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance leading-tight mt-4">
              Every decision backed by{' '}
              <span className="text-primary" style={{ textShadow: '0 0 30px oklch(0.7 0.2 45 / 0.4)' }}>
                real intelligence
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              One unified system connecting demand signals, lead behavior, 
              channel performance, and conversion outcomes—in real time.
            </p>
          </div>
        }
      >
        <DashboardMockup />
      </ContainerScroll>
    </section>
  )
}

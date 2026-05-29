'use client'

import { SmoothScroll } from '@/components/animations/smooth-scroll'
import { Navigation } from '@/components/sections/navigation'
import { BackgroundGradientAnimation } from '@/components/animations/background-gradient'
import { Hero } from '@/components/sections/hero'
import { PlatformPreview } from '@/components/sections/platform-preview'
import { TheGap } from '@/components/sections/the-gap'
import { CoreBelief } from '@/components/sections/core-belief'
import { IntelligenceModel } from '@/components/sections/intelligence-model'
import { Services } from '@/components/sections/services'
import { Features } from '@/components/sections/features'
import { SectionWithMockup } from '@/components/sections/section-with-mockup'
import { InteractiveFeatures } from '@/components/sections/interactive-features'
import { CaseStudy } from '@/components/sections/case-study'
import { Nurturing } from '@/components/sections/nurturing'
import { WhoWeWork } from '@/components/sections/who-we-work'
import { Credibility } from '@/components/sections/credibility'
import { Engagement } from '@/components/sections/engagement'
import { FinalCTA } from '@/components/sections/final-cta'
import { Footer } from '@/components/sections/footer'
import type { VerticalType } from '@/lib/types'

export default function SolutionPageClient({ verticalId }: { verticalId: VerticalType }) {
  return (
    <SmoothScroll>
      <main className="relative isolate min-h-screen bg-background overflow-x-hidden">
        <BackgroundGradientAnimation interactive containerClassName="fixed inset-0 -z-10 pointer-events-none" />
        <Navigation />
        <Hero selectedVertical={verticalId} />
        <PlatformPreview vertical={verticalId} />
        <TheGap vertical={verticalId} />
        <CoreBelief vertical={verticalId} />
        <IntelligenceModel vertical={verticalId} />
        <Services vertical={verticalId} />
        <Features vertical={verticalId} />
        <SectionWithMockup vertical={verticalId} />
        <InteractiveFeatures vertical={verticalId} />
        <CaseStudy />
        <Nurturing vertical={verticalId} />
        <WhoWeWork vertical={verticalId} />
        <Credibility vertical={verticalId} />
        <Engagement vertical={verticalId} />
        <FinalCTA vertical={verticalId} />
        <Footer />
      </main>
    </SmoothScroll>
  )
}

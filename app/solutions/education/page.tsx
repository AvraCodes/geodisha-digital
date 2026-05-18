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
import { Nurturing } from '@/components/sections/nurturing'
import { WhoWeWork } from '@/components/sections/who-we-work'
import { Credibility } from '@/components/sections/credibility'
import { Engagement } from '@/components/sections/engagement'
import { FinalCTA } from '@/components/sections/final-cta'
import { Footer } from '@/components/sections/footer'

export default function EducationSolution() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-background overflow-x-hidden">
        <BackgroundGradientAnimation 
          interactive={true} 
          containerClassName="fixed inset-0 z-0" 
        />
        
        <Navigation />
        
        <Hero 
          selectedVertical="education" 
        />
        
        <PlatformPreview vertical="education" />
        
        <TheGap vertical="education" />
        
        <CoreBelief vertical="education" />
        
        <IntelligenceModel vertical="education" />
        
        <Services vertical="education" />
        
        <Nurturing vertical="education" />
        
        <WhoWeWork vertical="education" />
        
        <Credibility vertical="education" />
        
        <Engagement vertical="education" />
        
        <FinalCTA vertical="education" />
        
        <Footer />
      </main>
    </SmoothScroll>
  )
}

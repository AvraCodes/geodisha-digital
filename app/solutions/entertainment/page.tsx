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

export default function EntertainmentSolution() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-background overflow-x-hidden">
        <BackgroundGradientAnimation 
          interactive={true} 
          containerClassName="fixed inset-0 z-0" 
        />
        
        <Navigation />
        
        <Hero 
          selectedVertical="film" 
        />
        
        <PlatformPreview vertical="film" />
        
        <TheGap vertical="film" />
        
        <CoreBelief vertical="film" />
        
        <IntelligenceModel vertical="film" />
        
        <Services vertical="film" />
        
        <Nurturing vertical="film" />
        
        <WhoWeWork vertical="film" />
        
        <Credibility vertical="film" />
        
        <Engagement vertical="film" />
        
        <FinalCTA vertical="film" />
        
        <Footer />
      </main>
    </SmoothScroll>
  )
}

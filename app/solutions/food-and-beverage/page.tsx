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

export default function FoodAndBeverageSolution() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-background overflow-x-hidden">
        <BackgroundGradientAnimation 
          interactive={true} 
          containerClassName="fixed inset-0 z-0" 
        />
        
        <Navigation />
        
        <Hero 
          selectedVertical="fnb" 
        />
        
        <PlatformPreview vertical="fnb" />
        
        <TheGap vertical="fnb" />
        
        <CoreBelief vertical="fnb" />
        
        <IntelligenceModel vertical="fnb" />
        
        <Services vertical="fnb" />
        
        <Nurturing vertical="fnb" />
        
        <WhoWeWork vertical="fnb" />
        
        <Credibility vertical="fnb" />
        
        <Engagement vertical="fnb" />
        
        <FinalCTA vertical="fnb" />
        
        <Footer />
      </main>
    </SmoothScroll>
  )
}

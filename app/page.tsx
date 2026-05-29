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
import { Testimonials } from '@/components/sections/testimonials'
import { FinalCTA } from '@/components/sections/final-cta'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  const selectedVertical = 'general'

  return (
    <SmoothScroll>
      <main className="relative isolate min-h-screen bg-background overflow-x-hidden" data-homepage="true">
        <BackgroundGradientAnimation 
          interactive={true} 
          containerClassName="fixed inset-0 -z-10 pointer-events-none" 
        />
        
        <Navigation />
        
        <Hero 
          selectedVertical={selectedVertical} 
        />
        
        <PlatformPreview vertical={selectedVertical} />
        
        <TheGap vertical={selectedVertical} />
        
        <CoreBelief vertical={selectedVertical} />
        
        <IntelligenceModel vertical={selectedVertical} />
        
        <Services vertical={selectedVertical} />
        
        <Features vertical={selectedVertical} />
        
        <SectionWithMockup vertical={selectedVertical} />
        
        <InteractiveFeatures vertical={selectedVertical} />
        
        <CaseStudy />
        
        <Nurturing vertical={selectedVertical} />
        
        <WhoWeWork vertical={selectedVertical} />
        
        <Credibility vertical={selectedVertical} />
        
        <Engagement vertical={selectedVertical} />
        
        <Testimonials />
        
        <FinalCTA vertical={selectedVertical} />
        
        <Footer />
      </main>
    </SmoothScroll>
  )
}

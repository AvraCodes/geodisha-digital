import { SmoothScroll } from '@/components/animations/smooth-scroll'
import { Defer } from '@/components/animations/defer'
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
import { Comparison } from '@/components/sections/comparison'
import { ProofMetrics } from '@/components/sections/proof-metrics'
import { Integrations } from '@/components/sections/integrations'
import { Insights } from '@/components/sections/insights'
import { FAQ } from '@/components/sections/faq'
import { Clients } from '@/components/sections/clients'
import { CapabilitiesBento } from '@/components/sections/capabilities-bento'
import { ImpactStats } from '@/components/sections/impact-stats'
import { Recognition } from '@/components/sections/recognition'
import { Team } from '@/components/sections/team'
import { EngagementModels } from '@/components/sections/engagement-models'
import { Contact } from '@/components/sections/contact'
import { Press } from '@/components/sections/press'
import { Channels } from '@/components/sections/channels'
import { Benchmarks } from '@/components/sections/benchmarks'
import { Process } from '@/components/sections/process'
import { ComparisonTable } from '@/components/sections/comparison-table'
import { Newsletter } from '@/components/sections/newsletter'

export default function Home() {
  const selectedVertical = 'general'

  return (
    <SmoothScroll>
      <main className="relative isolate min-h-screen bg-background overflow-x-hidden" data-homepage="true">
        <BackgroundGradientAnimation
          interactive={true}
          containerClassName="fixed inset-0 -z-10 pointer-events-none"
        />

        {/* Above the fold — rendered eagerly for a fast first paint */}
        <Navigation />
        <Hero selectedVertical={selectedVertical} />
        <Clients />
        <Press />
        <PlatformPreview vertical={selectedVertical} />

        {/* Everything below mounts as it scrolls into view (keeps the page light) */}
        <Defer minHeight={500}><TheGap vertical={selectedVertical} /></Defer>
        <Defer minHeight={500}><CoreBelief vertical={selectedVertical} /></Defer>
        <Defer minHeight={600}><Comparison /></Defer>
        <Defer minHeight={700}><CapabilitiesBento /></Defer>
        <Defer minHeight={600}><IntelligenceModel vertical={selectedVertical} /></Defer>
        <Defer minHeight={600}><Services vertical={selectedVertical} /></Defer>
        <Defer minHeight={600}><Channels /></Defer>
        <Defer minHeight={700}><Features vertical={selectedVertical} /></Defer>
        <Defer minHeight={600}><Benchmarks /></Defer>
        <Defer minHeight={500}><ProofMetrics /></Defer>
        <Defer minHeight={500}><ImpactStats /></Defer>
        <Defer minHeight={700}><SectionWithMockup vertical={selectedVertical} /></Defer>
        <Defer minHeight={900}><InteractiveFeatures vertical={selectedVertical} /></Defer>
        <Defer minHeight={500}><Integrations /></Defer>
        <Defer minHeight={1000}><CaseStudy /></Defer>
        <Defer minHeight={500}><Process /></Defer>
        <Defer minHeight={600}><Nurturing vertical={selectedVertical} /></Defer>
        <Defer minHeight={600}><WhoWeWork vertical={selectedVertical} /></Defer>
        <Defer minHeight={500}><Credibility vertical={selectedVertical} /></Defer>
        <Defer minHeight={400}><Recognition /></Defer>
        <Defer minHeight={600}><Engagement vertical={selectedVertical} /></Defer>
        <Defer minHeight={500}><Team /></Defer>
        <Defer minHeight={600}><ComparisonTable /></Defer>
        <Defer minHeight={500}><Testimonials /></Defer>
        <Defer minHeight={500}><Insights /></Defer>
        <Defer minHeight={700}><EngagementModels /></Defer>
        <Defer minHeight={500}><FAQ /></Defer>
        <Defer minHeight={600}><Contact /></Defer>
        <Defer minHeight={300}><Newsletter /></Defer>
        <Defer minHeight={400}><FinalCTA vertical={selectedVertical} /></Defer>

        <Footer />
      </main>
    </SmoothScroll>
  )
}

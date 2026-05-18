'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const engagementContent = {
  general: {
    title: 'How Engagement Typically Begins',
    sub: 'A structured, consultative approach every time',
    steps: [
      {
        title: 'Intelligence & Diagnostics Phase',
        desc: 'Understanding your current state, market gaps, and clear opportunities.'
      },
      {
        title: 'Strategy & Roadmap Presentation',
        desc: 'Clear, actionable recommendations grounded in data and intent signals.'
      },
      {
        title: 'Phased Execution',
        desc: 'Systematic implementation of branding and demand systems with checkpoints.'
      },
      {
        title: 'Continuous Optimization & Reporting',
        desc: 'Monthly insights, key learning, and performance evolution of your strategies.'
      }
    ],
    bottom: "No blind spends. No random execution."
  },
  education: {
    title: 'How We Typically Start',
    sub: 'High-predictability university admissions launch',
    steps: [
      {
        title: '1. Intelligence & Diagnostics (30 Days)',
        desc: 'Deconstruct current university brand perception, competitor gaps, and regional student query patterns.'
      },
      {
        title: '2. Strategy & Roadmap Presentation',
        desc: 'Institutional positioning roadmap and custom admission funnel diagnostics layout.'
      },
      {
        title: '3. Phased Execution',
        desc: 'Launch coordinated institutional branding campaigns paired with program-led admissions marketing.'
      },
      {
        title: '4. Monthly Reporting & Optimization',
        desc: 'Continuous tracking of enquiries to paid applications and counseling conversion rates.'
      }
    ],
    bottom: "No blind spends. No random campaigns."
  },
  film: {
    title: 'How Cinematic Campaigns Launch',
    sub: 'Stage 0 to 6 chronological promotion timeline',
    steps: [
      {
        title: 'Stage 0-1: Intake & Cast Analysis (Day 1–15)',
        desc: 'Film intake, risk mapping, genre baseline benchmarking, Cast Power Index, and region priority mapping.'
      },
      {
        title: 'Stage 2-3: Segmentation & Blueprinting (Day 15–30)',
        desc: 'Delineate primary ticket buyers vs social amplifiers. Sequence teasers, trailers, songs, and region-specific creatives.'
      },
      {
        title: 'Stage 4-5: Active Campaign Launch (Launch Phase)',
        desc: 'Paid media execution, A/B test hooks, data-led creator selections, and live producer dashboard setup.'
      },
      {
        title: 'Stage 6: Post-Release Intelligence',
        desc: 'Audit box office outcomes, regional demand accuracy, and archive audience metrics for the next film.'
      }
    ],
    bottom: "No PPT decks. Only live box office momentum data."
  },
  rcm: {
    title: 'How RCM Growth Funnels Align',
    sub: 'Converting practitioner searches to sales meetings',
    steps: [
      {
        title: '1. Practice Intent Diagnostics',
        desc: 'Identify healthcare practice sizes and practitioner search behaviors in target specialties.'
      },
      {
        title: '2. Qualification Pathway Setup',
        desc: 'Deploy behavioral tracking on medical billing pricing and complex RCM service pages.'
      },
      {
        title: '3. CRM Routing Webhook Setup',
        desc: 'Sync real-time practitioner intent cues directly to Zoho, Salesforce, or HubSpot sales queues.'
      },
      {
        title: '4. Closed-Loop Performance Audits',
        desc: 'Analyze which campaign channels deliver practicing decision-makers instead of job seekers.'
      }
    ],
    bottom: "We align marketing data with absolute sales team clarity."
  },
  fnb: {
    title: 'How Local Diner Funnels Activate',
    sub: 'Capturing restaurant discovery volume locally',
    steps: [
      {
        title: '1. Local SEO & GBP Keyword Audit',
        desc: 'Optimize Google Business Profile category tagging and geofenced menu keywords.'
      },
      {
        title: '2. Peak Demand Ad Deployments',
        desc: 'Set up geofenced search and social ads scheduled specifically around regional peak dining times.'
      },
      {
        title: '3. Direct Ordering Channels setup',
        desc: 'Configure outlet customized landing pages with chatbot-driven pickup, delivery or table booking.'
      },
      {
        title: '4. Loyalty Remarketing setups',
        desc: 'Deploy automated SMS/WhatsApp remarketing loyalty loops to drive customer repeat ordering rate.'
      }
    ],
    bottom: "Turn nearby hungry searches into loyal, repeat customers."
  },
  retail: {
    title: 'How Retail Campaigns Convert',
    sub: 'Precision conversion and footfall acceleration pipelines',
    steps: [
      {
        title: '1. Proximity Purchase Query Audits',
        desc: 'Map purchase-ready transactional keywords inside target brick-and-mortar outlet radiuses.'
      },
      {
        title: '2. Store Locator & Catalog Optimize',
        desc: 'Deploy high-converting landing pages and DTC checkout forms minimizing purchase friction.'
      },
      {
        title: '3. Omnichannel Proximity geoads',
        desc: 'Run precision geofenced ads to push searchers directly to online checkout or physical walk-ins.'
      },
      {
        title: '4. Abandoned Cart recovery config',
        desc: 'Configure dynamic remarketing catalogs and automated cart abandonment remarketing journeys.'
      }
    ],
    bottom: "Sustainable retail growth isn't doing more—it's doing what works."
  }
}

interface EngagementProps {
  vertical?: VerticalType
}

export function Engagement({ vertical = 'general' }: EngagementProps) {
  const current = engagementContent[vertical]

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 text-balance">
                {current.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <div className="space-y-6 mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              className="space-y-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  viewport={{ once: true, margin: '-50px' }}
                >
                  <TiltCard className="flex gap-6 w-full p-6 rounded-xl hover:bg-black/10 transition-colors border border-white/5 bg-black/5">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-500 font-bold text-lg">
                        0{index + 1}
                      </div>
                    </div>
                    <div className="flex-grow pt-1">
                      <h3 className="text-lg font-bold text-white mb-2 tracking-wide">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <RevealSection delay={0.3}>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="backdrop-blur-md bg-black/20 border border-white/10 rounded-lg p-8 text-center">
                <p className="text-lg font-semibold text-orange-400">
                  {current.bottom}
                </p>
                <p className="text-zinc-500 text-xs mt-2 font-light tracking-wide uppercase">
                  Everything is grounded in data and measured against clear commercial outcomes.
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

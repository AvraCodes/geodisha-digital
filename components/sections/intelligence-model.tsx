'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const modelContent = {
  general: {
    title: 'The GeoDisha Intelligence Model',
    sub: 'An Analytics-Backed Growth Framework',
    desc: 'Our model is industry-agnostic by design, because buyer behavior follows patterns—regardless of sector.',
    layers: [
      {
        number: '1',
        title: 'Demand & Intent Intelligence',
        analyze: [
          'Search and demand signals',
          'Geographic and segment-level interest',
          'Offering-level pull (programs, services, content)',
          'Competitive and reputation benchmarks'
        ],
        outcome: 'A clear understanding of current perception, real demand, and where change is required.'
      },
      {
        number: '2',
        title: 'Narrative & Credibility Engineering',
        analyze: [
          'Clear positioning aligned to actual demand',
          'Leadership and institutional visibility',
          'Proof-driven storytelling (outcomes, process, credibility)',
          'Media, content, and search alignment'
        ],
        outcome: 'A coherent, credible narrative—consistent across digital, media, and discovery channels.'
      },
      {
        number: '3',
        title: 'Conversion & Growth Engine',
        analyze: [
          'Performance marketing (search, social, program- or service-led)',
          'Funnel design and lead quality logic',
          'Automation across email, WhatsApp, webinars, and content',
          'Conversion optimization across enquiry, application, or sales stages'
        ],
        outcome: 'Movement from interest → intent → conversion, with visibility at every step.'
      }
    ]
  },
  education: {
    title: 'The Analytics-Backed Admissions Model',
    sub: 'Admissions & Reputation Growth Framework',
    desc: 'We help universities construct predictable admissions pipelines aligned to modern student decision behavior.',
    layers: [
      {
        number: '1',
        title: 'Brand & Demand Intelligence',
        analyze: [
          'Search & demand analysis',
          'State and city-wise interest mapping',
          'Program-level pull (Engineering, Management, Emerging programs)',
          'Competitive & reputation analysis'
        ],
        outcome: 'Clear understanding of what image exists today — and what must change.'
      },
      {
        number: '2',
        title: 'Narrative & Brand Engineering',
        analyze: [
          'University-level brand positioning',
          'Leadership (VC/Director/Dean) visibility strategy',
          'Research, innovation & student success storytelling',
          'PR, media & reputation alignment'
        ],
        outcome: 'A coherent, credible public narrative across digital, media, and search.'
      },
      {
        number: '3',
        title: 'Admissions Growth Engine',
        analyze: [
          'Paid media (search, social, performance campaigns)',
          'Lead quality scoring & funnel design',
          'Automation across email, WhatsApp, SMS, webinars, videos',
          'Application and enrollment conversion optimization'
        ],
        outcome: 'Movement from enquiries → paid applications → enrollments.'
      }
    ]
  },
  film: {
    title: 'The Data-Driven Film Promotion Blueprint',
    sub: 'Opening Weekend Velocity Framework',
    desc: 'Our system replaces traditional media hype with precision sentiment tracking and targeted regional campaigns.',
    layers: [
      {
        number: '1',
        title: 'Intake & Market Pull Intelligence',
        analyze: [
          'Cast & crew audience overlap and pull',
          'Director & genre historical baseline benchmarks',
          'Language & dubbing impact on targeted regions',
          'Social listening vs box office correlation modelling'
        ],
        outcome: 'A clear Cast Power Index, risk mapping, and Region Priority Matrix before any spend.'
      },
      {
        number: '2',
        title: 'Segmentation & Campaign Blueprinting',
        analyze: [
          'Audience segmentation (primary ticket buyers vs social amplifiers)',
          'Platform mix, timing, and platform behavior priority setup',
          'Teaser / trailer drop velocity logic & creative hooks',
          'Song, reel, and actor content deployment sequencing'
        ],
        outcome: 'A detailed 90-day Digital Promotion Blueprint removing all blind spots.'
      },
      {
        number: '3',
        title: 'Campaign Execution & Live Dashboards',
        analyze: [
          'Performance-driven paid regional campaigns',
          'Creator and influencer data-led selection',
          'Real-time automated dashboard views for directors & producers',
          'Post-release performance audits and learning bank archive'
        ],
        outcome: 'Active momentum, complete transparency on spend-to-ROI, and dynamic adjustments.'
      }
    ]
  },
  rcm: {
    title: 'The 6-Stage Medical Billing Funnel',
    sub: 'Healthcare Lead Qualification Model',
    desc: 'We convert your marketing channels into a pre-sales qualification system so your sales reps speak to true buyers.',
    layers: [
      {
        number: '1',
        title: 'Awareness & Demand Capture',
        analyze: [
          'Search and RCM demand signaling queries',
          'Segment-level practitioner interest mapping',
          'Competitor reputation and billing benchmarks',
          'Primary billing friction points by practice type'
        ],
        outcome: 'Accurate mapping of high-intent practitioners actively looking to optimize collections.'
      },
      {
        number: '2',
        title: 'Qualification & Nurture System',
        analyze: [
          'Content consumption depth and dwell times',
          'Service-specific page return behaviors',
          'Problem context & operational clarity engagement',
          'Lead suitability filters (Researchers vs buyers)'
        ],
        outcome: 'Prospects educated on billing challenges and pre-qualified before pricing calls.'
      },
      {
        number: '3',
        title: 'Sales Enablement & CRM Integration',
        analyze: [
          'Commercial intent actions (Pricing explores, fit checks)',
          'Bidirectional CRM syncing (HubSpot, Zoho, Salesforce)',
          'Lead routing logic and automated practice alerts',
          'Closed-loop campaign-to-revenue attribution models'
        ],
        outcome: 'Triggering sales reps only when intent is validated, reducing sales cycle lengths.'
      }
    ]
  },
  fnb: {
    title: 'The F&B Local SEO & Ad Pipeline',
    sub: 'Local Discovery & Direct Order Engine',
    desc: 'Target local searches and capture nearby diners when they are looking for your culinary offerings.',
    layers: [
      {
        number: '1',
        title: 'Local Search SEO Optimization',
        analyze: [
          'Google Business Profile and category keywords',
          'Local keyword queries ("near me", cuisine-specific)',
          'Menu and categories indexing by store branch',
          'Review generation & local reputation scores'
        ],
        outcome: 'Maximized walk-ins, phone calls, and direct navigation requests.'
      },
      {
        number: '2',
        title: 'Paid Local Ads Setup',
        analyze: [
          'Google, Facebook, and Instagram local geofencing',
          'Peak hour and seasonal dining demand variations',
          'Menu-based programmatic targeting campaigns',
          'Dynamic creative A/B testing variations'
        ],
        outcome: 'Reaching high-intent consumers precisely when they are ready to dine or place an order.'
      },
      {
        number: '3',
        title: 'Diner Retention & Order Conversion',
        analyze: [
          'Diner lifetime value and frequency of visits',
          'Review collection & active online reputation',
          'Direct online ordering patterns versus aggregator portals',
          'SMS/WhatsApp loyalty promotional response rates'
        ],
        outcome: 'Increased customer repeat rate, decreasing dependency on third-party food platforms.'
      }
    ]
  },
  retail: {
    title: 'The Omnichannel Retail Conversion Engine',
    sub: 'Revenue-First Conversion Architecture',
    desc: 'Stop making generic digital noise. Guide active buyer interest straight to checkout, online or offline.',
    layers: [
      {
        number: '1',
        title: 'Intent Discovery & Local Mapping',
        analyze: [
          'Location intelligence & store proximity data',
          'Search query transactional intent signals',
          'Omnichannel purchase pathways (Search to store)',
          'Competitor product and positioning gaps'
        ],
        outcome: 'Reaching the right buyer in the right geographic radius precisely when they want to buy.'
      },
      {
        number: '2',
        title: 'Digital conversion & Funnel optimization',
        analyze: [
          'Landing page conversion rates and checkout friction points',
          'A/B test variations of purchase hooks',
          'Product page copy resonance and load speeds',
          'Aggregator dependency reduction metrics'
        ],
        outcome: 'A high-fidelity digital shopping journey optimized to convert traffic to paying customers.'
      },
      {
        number: '3',
        title: 'Retargeting & LTV Engineering',
        analyze: [
          'Cart abandonment behavioral cues & email triggers',
          'Customer repeat buyer rates and purchase cycles',
          'Dynamic search & social product retargeting',
          'ROAS (Return on Ad Spend) efficiency metrics'
        ],
        outcome: 'Maximized direct sales revenue, higher repeat rate, and sustainable retail scaling.'
      }
    ]
  }
}

interface IntelligenceModelProps {
  vertical?: VerticalType
}

export function IntelligenceModel({ vertical = 'general' }: IntelligenceModelProps) {
  const current = modelContent[vertical]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="intelligence-model" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-7xl mx-auto">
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
              <p className="text-lg text-orange-400 mb-12">
                {current.sub}
              </p>
              <p className="text-base text-zinc-300 leading-relaxed font-light mb-12 max-w-3xl">
                {current.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <AnimatePresence mode="wait">
            <motion.div 
              key={vertical} 
              className="space-y-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.layers.map((layer, index) => (
                <motion.div
                  key={layer.number}
                  variants={itemVariants}
                >
                  <TiltCard className="border border-white/10 rounded-xl p-8 backdrop-blur-md bg-black/20 hover:bg-black/30 transition-colors h-full">
                    <div className="flex gap-4 mb-6">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
                        <span className="text-orange-400 font-bold text-lg">{layer.number}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-wide pt-1.5">{layer.title}</h3>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
                          What we analyze
                        </h4>
                        <ul className="space-y-2">
                          {layer.analyze.map((item, i) => (
                            <li key={i} className="text-sm text-zinc-300 flex gap-2 font-light">
                              <span className="text-orange-500 font-medium">•</span> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-t sm:border-t-0 sm:border-l border-white/5 pt-4 sm:pt-0 sm:pl-6">
                        <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-3">
                          Strategic Outcome
                        </h4>
                        <p className="text-sm text-zinc-300 leading-relaxed font-light">
                          {layer.outcome}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { SkewCard } from '@/components/ui/skew-card'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const servicesContent = {
  general: {
    title: 'What We Actually Do',
    sub: 'What We Do (And Where It Fits)',
    services: [
      {
        category: 'Intelligence & Strategy',
        items: [
          'Market and demand intelligence reports',
          'Competitive and perception benchmarking',
          'Funnel and lifecycle diagnostics'
        ]
      },
      {
        category: 'Branding & Reputation',
        items: [
          'Brand positioning and messaging systems',
          'Leadership and institutional visibility',
          'Content and social ecosystems'
        ]
      },
      {
        category: 'Growth & Demand Generation',
        items: [
          'Paid media strategy and execution',
          'Landing pages and microsites',
          'Lead nurturing and automation journeys'
        ]
      },
      {
        category: 'Conversion & Sales Enablement',
        items: [
          'CRM integration (Zoho, HubSpot, Salesforce)',
          'Funnel reporting and optimization',
          'Sales and counselor dashboards'
        ]
      }
    ],
    bottom: "We don’t replace tools. We make them intelligent."
  },
  education: {
    title: 'What We Do (And Where It Fits)',
    sub: 'University Strategic Solutions',
    services: [
      {
        category: 'Intelligence & Strategy',
        items: [
          'University intelligence reports',
          'Market & competitor benchmarking',
          'Admission funnel diagnostics'
        ]
      },
      {
        category: 'Branding & Reputation',
        items: [
          'Institutional branding & positioning',
          'PR, media & leadership visibility',
          'Social media strategy & content ecosystems'
        ]
      },
      {
        category: 'Admissions Marketing',
        items: [
          'Paid ads (search, social, program-led)',
          'Landing pages & microsites with chatbots',
          'Lead nurturing & automation journeys'
        ]
      },
      {
        category: 'Conversion & Counseling Support',
        items: [
          'CRM integration (Zoho, HubSpot, Salesforce)',
          'Funnel optimization & reporting',
          'Counselor enablement & dashboards'
        ]
      }
    ],
    bottom: "We don’t replace systems. We make systems work."
  },
  film: {
    title: 'Precision Movie Promotion Capabilities',
    sub: 'Box Office & Streaming Acceleration Systems',
    services: [
      {
        category: 'Stage 0-1: Intake & Sentiment',
        items: [
          'Cast Power Index and crew overlap scoring',
          'Regional dubbing & language priority matrices',
          'Social listening and box office sentiment modeling'
        ]
      },
      {
        category: 'Stage 2-3: Strategy & Blueprinting',
        items: [
          '90-day Digital Promotion blueprint',
          'Teaser, trailer, song, and reel release sequencing',
          'Audience personas with targeted platform setups'
        ]
      },
      {
        category: 'Stage 4-5: Execution & Dashboard',
        items: [
          'Live real-time analytics dashboards for directors & producers',
          'Performance paid regional campaign scaling',
          'Data-vetted creator and influencer activation'
        ]
      },
      {
        category: 'Stage 6: Post-Release Learning',
        items: [
          'Film performance box office analytics audit',
          'Audience intelligence database archival',
          'Key recommendations for future crew and star casting'
        ]
      }
    ],
    bottom: "We replace slide decks with active dashboard control."
  },
  rcm: {
    title: 'Pre-Sales Growth Solutions',
    sub: 'RCM & Healthcare Systems Setup',
    services: [
      {
        category: 'Diagnostics & Setup',
        items: [
          'Billing search query volume and RCM intelligence reports',
          'Funnel diagnostics & existing website review',
          'Competitor medical billing reputation audit'
        ]
      },
      {
        category: 'Targeting & Ads',
        items: [
          'Practice-size specific geofenced campaigns',
          'Decision-maker intent paid search campaigns',
          'Commercial copy and landing page deployment'
        ]
      },
      {
        category: 'Qualification & Nurturing',
        items: [
          'Behavioral page return & dwell analytics',
          'Contextual healthcare collections nurturing campaigns',
          'Research vs buy intent logic filtering'
        ]
      },
      {
        category: 'Systems Integration',
        items: [
          'Bidirectional CRM routing webhook setups',
          'Sales accepted opportunity tracking',
          'Ad-to-Closed Closed-Loop attribution modeling'
        ]
      }
    ],
    bottom: "We help medical billing companies turn marketing data into sales clarity."
  },
  fnb: {
    title: 'Local Diner Acquisition Solutions',
    sub: 'Local SEO & Direct Reservation Pipelines',
    services: [
      {
        category: 'Local Search SEO',
        items: [
          'Google Business Profile optimization near me',
          'Menu category tagging and geo-based keyword setup',
          'Online rating review generation & active reputation'
        ]
      },
      {
        category: 'Paid Geofenced Ads',
        items: [
          'Peak hours ordering geofenced social campaigns',
          'Cuisine-specific local search ads',
          'Programmatic menu promotions'
        ]
      },
      {
        category: 'Direct Ordering Channels',
        items: [
          'Restaurant customized landing pages',
          'Menu-based ordering funnel optimizations',
          'Chatbot-led reservations systems'
        ]
      },
      {
        category: 'Loyalty Retention',
        items: [
          'SMS/WhatsApp remarketing loyalty setups',
          'Frequency & recency buyer analytics mapping',
          'Exclusive diner retargeting campaigns'
        ]
      }
    ],
    bottom: "We turn local search volume into direct menu checkouts."
  },
  retail: {
    title: 'Omnichannel Conversion Solutions',
    sub: 'High-Impact Retail Digital Operations',
    services: [
      {
        category: 'Intent Mapping',
        items: [
          'Geographic radius purchase query diagnostics',
          'Omnichannel customer pathway audits',
          'Competitor product pricing and catalog benchmark'
        ]
      },
      {
        category: 'Store Proximity Ads',
        items: [
          'Location-intelligence geofenced footfall ads',
          'Transaction-intent search keyword campaigns',
          'Store locator landing page optimizations'
        ]
      },
      {
        category: 'Checkout Conversions',
        items: [
          'E-commerce checkout friction audits',
          'Product description copywriting A/B tests',
          'Aggregator margin impact calculations'
        ]
      },
      {
        category: 'LTV & Cart Remarketing',
        items: [
          'Dynamic product display retargeting',
          'Abandoned checkout automated triggers',
          'Customer purchase frequency lifecycles setup'
        ]
      }
    ],
    bottom: "Because sustainable retail scaling is doing what works."
  }
}

interface ServicesProps {
  vertical?: VerticalType
}

export function Services({ vertical = 'general' }: ServicesProps) {
  const current = servicesContent[vertical]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="services" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto relative z-10">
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
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <motion.div
          className="grid sm:grid-cols-2 gap-x-16 gap-y-24 mb-16 pt-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              className="grid sm:grid-cols-2 gap-x-16 gap-y-24 col-span-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {current.services.map((service, index) => {
                const gradients = [
                  { from: '#ffbc00', to: '#ff4500' },
                  { from: '#ff4500', to: '#dc143c' },
                  { from: '#ff8c00', to: '#ffbc00' },
                  { from: '#dc143c', to: '#ff8c00' }
                ];
                const gradient = gradients[index % gradients.length];
                
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <SkewCard 
                      title={service.category}
                      gradientFrom={gradient.from}
                      gradientTo={gradient.to}
                    >
                      <ul className="space-y-4">
                        {service.items.map((item, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="text-orange-500 flex-shrink-0 mt-1">•</span>
                            <span className="text-sm text-zinc-300 leading-relaxed font-light">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </SkewCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <RevealSection delay={0.3}>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="p-8 text-center border-white/10 backdrop-blur-md bg-black/20">
                <p className="text-lg text-white font-medium">
                  {current.bottom}
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

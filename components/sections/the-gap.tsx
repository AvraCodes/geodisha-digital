'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { RevealSection } from '@/components/animations/reveal-section'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const gapContent = {
  general: {
    title: 'What Most Organizations Experience',
    sub: 'Across industries, the pattern is consistent:',
    problems: [
      'High marketing spend, low confidence in results',
      'Strong offerings, weak or inconsistent public narrative',
      'Plenty of enquiries, very few high-quality conversions',
      'Tools everywhere—CRM, ads, automation—but no decision intelligence inside them'
    ],
    bridge: "Campaigns exist. Platforms exist. Dashboards exist. What’s missing is designed intelligence—the logic that connects data, decisions, and outcomes."
  },
  education: {
    title: 'What Most Universities Experience',
    sub: 'For institutions seeking high-quality applications, the pattern is consistent:',
    problems: [
      'High marketing spend, low admission predictability',
      'Lots of enquiries, few paid applications',
      'Strong academics, weak or inconsistent public narrative',
      'Tools everywhere (CRM, ads, portals), but no intelligence inside them'
    ],
    bridge: "Tools exist. Campaigns exist. What’s missing is designed intelligence and conversion logic that turns enquiries into enrollments."
  },
  film: {
    title: 'Why Film Marketing Fails Without Data',
    sub: 'Most movie promotional campaigns face the same baseline risks:',
    problems: [
      'Money is spent on promotion before mapping real regional demand',
      'Same generic creatives are pushed across diverse cultural regions',
      'Star power is assumed, not measured or statistically validated',
      'Marketing teams react after release instead of predicting outcomes'
    ],
    bridge: "Trailers exist. Hype exists. What’s missing is designed intelligence—turning movie marketing into a measurable, predictable promotion system."
  },
  rcm: {
    title: 'Why Traditional Marketing Fails RCM Brands',
    sub: 'Healthcare and medical billing service sales teams lose hours to:',
    problems: [
      'Under-sized practices with no scale or intent to buy',
      'Students, job seekers, and price shoppers clogging the pipeline',
      'Prospects who do not understand RCM and billing service values',
      'Systems everywhere (CRM, ads), but zero data deciding lead readiness'
    ],
    bridge: "Brochures exist. Lead lists exist. What’s missing is behavioral analytics that let real buy-intent pull sales in, rather than pushing unqualified volume."
  },
  fnb: {
    title: 'Where Most Restaurant Marketing Fails',
    sub: 'Food & Beverage brands struggle to capture local searches because of:',
    problems: [
      'Weak Google Business Profile and lack of cuisine-based SEO setup',
      'Paid ads deployed broadly without targeting seasonal or peak hour demand',
      'High customer acquisition costs with zero repeat loyalty engineering',
      'No localized landing pages for multi-outlet food chains'
    ],
    bridge: "Menus exist. Outlets exist. What’s missing is designed local targeting that connects nearby hungry searches to your digital funnel."
  },
  retail: {
    title: 'Stop Marketing. Start Converting.',
    sub: 'Most retail campaigns create generic noise rather than sales:',
    problems: [
      'High web traffic or ad impressions, but low checkout conversion rate',
      'Heavy dependency on third-party aggregators eating into profit margins',
      'Digital campaigns that fail to drive real-world physical store visits',
      'Budget wasted targeting broad demographics rather than active buyers nearby'
    ],
    bridge: "Attention exists. Clicks exist. What’s missing is a precision conversion engine that turns digital attention into online or in-store purchases."
  }
}

interface TheGapProps {
  vertical?: VerticalType
}

export function TheGap({ vertical = 'general' }: TheGapProps) {
  const current = gapContent[vertical]

  return (
    <section id="approach" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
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
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
                {current.title}
              </h2>
              <p className="text-lg text-muted-foreground mb-12">
                {current.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealSection>

        <AnimatePresence mode="wait">
          <motion.div
            key={vertical}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4 mb-12"
          >
            {current.problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <TiltCard className="flex gap-4 p-4 border border-white/10 rounded-lg backdrop-blur-md bg-black/20 hover:bg-black/35 transition-colors">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <p className="text-base text-foreground leading-relaxed">
                    {problem}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <RevealSection delay={0.3}>
          <AnimatePresence mode="wait">
            <motion.div
              key={vertical}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <TiltCard className="border border-white/10 rounded-lg p-8 backdrop-blur-md bg-black/20">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
                  THE LOGIC GAP
                </h3>
                <p className="text-base text-zinc-300 leading-relaxed font-light">
                  {current.bridge}
                </p>
              </TiltCard>
            </motion.div>
          </AnimatePresence>
        </RevealSection>
      </div>
    </section>
  )
}

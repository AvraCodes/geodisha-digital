import type { VerticalType } from '@/lib/types'

// ── Hero ────────────────────────────────────────────────────────────────────
export const heroContent: Record<VerticalType, {
  badge: string; headline: [string, string]; desc: [string, string, string]
  cta1: string; cta1Href: string; cta2: string; cta2Href: string
  statVal: string; statLabel: string; statBar: string
  stat1Val: string; stat1Label: string; stat2Val: string; stat2Label: string; stat3Val: string; stat3Label: string
}> = {
  general: {
    badge: 'ANALYTICS-DRIVEN DIGITAL STRATEGY',
    headline: ['Predictable Growth', 'Built on intelligence'],
    desc: ['Most organizations don\'t struggle with marketing — they struggle with predictability, perception, and conversion.', 'GeoDisha Digital is an analytics-backed growth partner that helps organizations design intelligence-led branding and demand systems—so visibility turns into credibility, and interest turns into outcomes.', 'We don\'t run campaigns in isolation. We build systems that make growth predictable.'],
    cta1: 'See How It Works', cta1Href: '#intelligence-model', cta2: 'Explore Our Approach', cta2Href: '#approach',
    statVal: '94%', statLabel: 'Forecast Confidence', statBar: '94%',
    stat1Val: '340%', stat1Label: 'Pipeline Lift', stat2Val: '41%', stat2Label: 'Lower CAC', stat3Val: '6', stat3Label: 'Verticals Served',
  },
  education: {
    badge: 'HIGHER EDUCATION GROWTH & ADMISSIONS',
    headline: ['University Growth', 'Built on credibility'],
    desc: ['Universities don\'t struggle with marketing — they struggle with predictability, perception, and conversion.', 'We are an analytics-backed growth and branding partner for universities — helping institutions turn visibility into credibility and enquiries into enrollments.', 'We don\'t just run admission campaigns. We construct intelligent, unified recruitment engines.'],
    cta1: 'Request Intelligence Preview', cta1Href: '#contact', cta2: 'Explore Admissions Model', cta2Href: '#intelligence-model',
    statVal: '280%', statLabel: 'Lead Volume Growth', statBar: '92%',
    stat1Val: '21%', stat1Label: 'Lead to Application', stat2Val: '390', stat2Label: 'Cost Per Lead (Rs)', stat3Val: '72%', stat3Label: 'WhatsApp Open Rate',
  },
  film: {
    badge: 'CINEMATIC ENTERTAINMENT PROMOTION',
    headline: ['Predictable Velocity', 'For Film & Media'],
    desc: ['Most film promotions fail because money is spent before knowing demand, and star power is assumed rather than measured.', 'We turn movie marketing into a high-precision, live data-led promotion system, maximizing opening weekend velocity and streaming performance.', 'From teaser drop velocity to regional priority maps, we replace PPT summaries with active dashboard control.'],
    cta1: 'Get Intake Blueprint', cta1Href: '#contact', cta2: 'See 6-Stage Strategy', cta2Href: '#intelligence-model',
    statVal: '150%', statLabel: 'Of Opening Target', statBar: '88%',
    stat1Val: '7%', stat1Label: 'Trailer Search CTR', stat2Val: '40', stat2Label: 'Cities Mapped', stat3Val: '6', stat3Label: 'Stage Model',
  },
  rcm: {
    badge: 'HEALTHCARE & RCM DEMAND SYSTEMS',
    headline: ['Lead Quality', 'For Medical Billing'],
    desc: ['Healthcare service companies don\'t have a lead problem — they have a lead quality and sales efficiency problem.', 'We help medical billing and RCM firms replace volume campaigns with behavior-driven qualification systems.', 'Ensure your sales team only speaks to healthcare practitioners and practice managers who are qualified, informed, and serious.'],
    cta1: 'Request RCM Diagnostic', cta1Href: '#contact', cta2: 'Explore RCM Funnel', cta2Href: '#intelligence-model',
    statVal: '58%', statLabel: 'Less Wasted Sales Time', statBar: '90%',
    stat1Val: '74%', stat1Label: 'High-Intent Time', stat2Val: '44%', stat2Label: 'Less Junk Leads', stat3Val: '7', stat3Label: 'Lead Quality Score',
  },
  fnb: {
    badge: 'FOOD & BEVERAGE LOCAL FOOTFALL',
    headline: ['Turn Hungry Searches', 'Into Loyal Diners'],
    desc: ['Restaurants don\'t just compete on taste anymore — they compete on local visibility, convenience, and digital presence.', 'We help food & beverage chains drive local footfall, increase online orders, and build lasting customer loyalty.', 'Our solutions index local search demand to reach hungry customers exactly when they are ready to order.'],
    cta1: 'Request SEO Audit', cta1Href: '#contact', cta2: 'See Menu Campaigns', cta2Href: '#intelligence-model',
    statVal: '71%', statLabel: 'Local Order Lift', statBar: '89%',
    stat1Val: '370%', stat1Label: 'Follower Growth', stat2Val: '40', stat2Label: 'Posts Per Month', stat3Val: '6', stat3Label: 'Engagement Rate',
  },
  retail: {
    badge: 'RETAIL CONVERSION OPTIMIZATION',
    headline: ['Retail Marketing', 'That Actually Sells'],
    desc: ['Visibility doesn\'t pay the bills. Sales do. At GeoDisha, we stop general retail marketing noise and start converting.', 'Using behavioral signals and location intelligence, we guide customers from digital attention straight to checkout and physical stores.', 'No vanity metrics, no guesswork. Just precision retail marketing engineered to drive transactional growth.'],
    cta1: 'Request Retail Audit', cta1Href: '#contact', cta2: 'Explore Retail Metrics', cta2Href: '#intelligence-model',
    statVal: '44%', statLabel: 'Checkout Conversion Lift', statBar: '87%',
    stat1Val: '310%', stat1Label: 'ROAS', stat2Val: '29%', stat2Label: 'Less Cart Drop-off', stat3Val: '240%', stat3Label: 'Repeat Rate',
  },
}

// ── Platform Preview ─────────────────────────────────────────────────────────
export const previewContent: Record<VerticalType, { badge: string; title: string; desc: string }> = {
  general: { 
    badge: 'DECISION HUB', 
    title: 'Predictable Growth backed by Behavioral Analytics', 
    desc: 'Consolidate demand signals, market sentiment indicators, and user touchpoints into a unified marketing command center.' 
  },
  education: { 
    badge: 'ADMISSIONS CONTROL', 
    title: 'Enrollment Funnels backed by Unified Telemetry', 
    desc: 'Track enquiries from high-intent Google searches directly through automated WhatsApp drip pipelines to final counselor conversions.' 
  },
  film: { 
    badge: 'BOX OFFICE CONTROL', 
    title: 'Cinematic Velocity backed by Sentiment Diagnostics', 
    desc: 'Monitor regional buzz index, trailer drop velocity, and actor sentiment profiles to optimize ad allocation in real-time.' 
  },
  rcm: { 
    badge: 'RCM ACQUISITION', 
    title: 'Practice Pipelines backed by Behavioral Filters', 
    desc: 'Qualify medical practitioners and billing managers automatically based on commercial intent actions before routing to sales.' 
  },
  fnb: { 
    badge: 'FOOTFALL COMMAND', 
    title: 'Diner Acquisitions backed by Location SEO', 
    desc: 'Index search intent near outlet boundaries to drive nearby footfall and loyal recurring checkouts.' 
  },
  retail: { 
    badge: 'CONVERSION OPERATIONS', 
    title: 'Omnichannel Revenue backed by Checkout Audits', 
    desc: 'Bridge proximity search metrics with direct e-commerce landing sales and in-store geofenced visits.' 
  },
}

// ── The Gap ──────────────────────────────────────────────────────────────────
export const gapContent: Record<VerticalType, { title: string; sub: string; problems: string[]; bridge: string }> = {
  general: { title: 'What Most Organizations Experience', sub: 'Across industries, the pattern is consistent:', problems: ['High marketing spend, low confidence in results', 'Strong offerings, weak or inconsistent public narrative', 'Plenty of enquiries, very few high-quality conversions', 'Tools everywhere—CRM, ads, automation—but no decision intelligence inside them'], bridge: "Campaigns exist. Platforms exist. Dashboards exist. What's missing is designed intelligence—the logic that connects data, decisions, and outcomes." },
  education: { title: 'What Most Universities Experience', sub: 'For institutions seeking high-quality applications, the pattern is consistent:', problems: ['High marketing spend, low admission predictability', 'Lots of enquiries, few paid applications', 'Strong academics, weak or inconsistent public narrative', 'Tools everywhere (CRM, ads, portals), but no intelligence inside them'], bridge: "Tools exist. Campaigns exist. What's missing is designed intelligence and conversion logic that turns enquiries into enrollments." },
  film: { title: 'Why Film Marketing Fails Without Data', sub: 'Most movie promotional campaigns face the same baseline risks:', problems: ['Money is spent on promotion before mapping real regional demand', 'Same generic creatives are pushed across diverse cultural regions', 'Star power is assumed, not measured or statistically validated', 'Marketing teams react after release instead of predicting outcomes'], bridge: "Trailers exist. Hype exists. What's missing is designed intelligence—turning movie marketing into a measurable, predictable promotion system." },
  rcm: { title: 'Why Traditional Marketing Fails RCM Brands', sub: 'Healthcare and medical billing service sales teams lose hours to:', problems: ['Under-sized practices with no scale or intent to buy', 'Students, job seekers, and price shoppers clogging the pipeline', 'Prospects who do not understand RCM and billing service values', 'Systems everywhere (CRM, ads), but zero data deciding lead readiness'], bridge: "Brochures exist. Lead lists exist. What's missing is behavioral analytics that let real buy-intent pull sales in, rather than pushing unqualified volume." },
  fnb: { title: 'Where Most Restaurant Marketing Fails', sub: 'Food & Beverage brands struggle to capture local searches because of:', problems: ['Weak Google Business Profile and lack of cuisine-based SEO setup', 'Paid ads deployed broadly without targeting seasonal or peak hour demand', 'High customer acquisition costs with zero repeat loyalty engineering', 'No localized landing pages for multi-outlet food chains'], bridge: "Menus exist. Outlets exist. What's missing is designed local targeting that connects nearby hungry searches to your digital funnel." },
  retail: { title: 'Stop Marketing. Start Converting.', sub: 'Most retail campaigns create generic noise rather than sales:', problems: ['High web traffic or ad impressions, but low checkout conversion rate', 'Heavy dependency on third-party aggregators eating into profit margins', 'Digital campaigns that fail to drive real-world physical store visits', 'Budget wasted targeting broad demographics rather than active buyers nearby'], bridge: "Attention exists. Clicks exist. What's missing is a precision conversion engine that turns digital attention into online or in-store purchases." },
}

// ── Core Belief ──────────────────────────────────────────────────────────────
export const beliefContent: Record<VerticalType, { title1: string; title2: string; intro: string; items: string[]; question: string }> = {
  general: { title1: "We Don't Start With Campaigns.", title2: "We Start With Intelligence.", intro: "Before any spend is scaled, GeoDisha decodes:", items: ['Demand and intent signals', 'Market perception and credibility gaps', 'Competitive positioning', 'Conversion and decision behavior'], question: "Where should you invest, how much, and why?" },
  education: { title1: "We Don't Start With Campaigns.", title2: "We Start With Intelligence.", intro: "Before spending a single rupee, we decode:", items: ['Demand, search & city-wise interest mapping', 'University-level brand perception & credibility gaps', 'Competitor positioning & admissions gaps', 'Conversion & counseling enrollment behavior'], question: "Where should the university invest, how much, and why?" },
  film: { title1: "We Don't Start With Hype.", title2: "We Start With Data.", intro: "Before launching promotional media, we analyze:", items: ['Cast Power Index & audience overlap', 'Actor & director historical performance', 'Regional strength & dubbing impact', 'Social sentiment vs box office correlations'], question: "Where should the theatrical or streaming spend be allocated, how much, and why?" },
  rcm: { title1: "We Don't Start With Outreach.", title2: "We Start With Intent.", intro: "Before launching lead campaigns, we map:", items: ['Healthcare practice sizes & geographic distribution', 'Decision maker searching behaviors & search query data', 'Common RCM pain points & practice objections', 'Digital touchpoints and CRM qualification paths'], question: "Which practices represent real, serious commercial intent and how do we target them?" },
  fnb: { title1: "We Don't Start With Broad Ads.", title2: "We Start With Local Pull.", intro: "Before spending on culinary media, we study:", items: ['Geographic search queries "near me"', 'Cuisine preference variations by outlet location', 'Competitor ratings & local review benchmarks', 'Peak hour dining & order patterns'], question: "Where is the highest search intent for dining, and how do we capture it locally?" },
  retail: { title1: "We Don't Start With Awareness.", title2: "We Start With Checkout.", intro: "Before investing in digital impressions, we optimize:", items: ['Buyer location & store proximity data', 'Search query transaction intent indices', 'Checkout funnel drop-off triggers', 'Omnichannel purchase conversion paths'], question: "Which customer actions signal absolute readiness to buy, online or in-store?" },
}

// ── Credibility ──────────────────────────────────────────────────────────────
export const credibilityContent: Record<VerticalType, { title: string; reasons: string[]; proof: string }> = {
  general: { title: 'Why Clients Choose GeoDisha', reasons: ['Analytics-first, not campaign-first thinking', 'Deep understanding of complex B2B buying journeys', 'Experience across branding, demand, and conversion', 'Outcome thinking—not vanity metrics'], proof: 'Logos, anonymized case snapshots, or metrics can live here.' },
  education: { title: 'Why Institutions Work With Us', reasons: ['Analytics-first admissions approach', 'Education-only strategic specialization', 'Proven experience across institutional branding + admissions', 'Clear outcome thinking (enrollments, not vanity metrics)'], proof: 'University logos, anonymized enrollment case snapshots, and application lift metrics live here.' },
  film: { title: 'Why Studios Trust GeoDisha', reasons: ['Data-vetted casting and regional priority maps', 'Real-time trailer velocity and sentiment tracking', 'Opening-weekend forecasting, not guesswork', 'Live producer dashboards over post-release decks'], proof: 'Opening weekends tracked against live regional demand, with campaigns reaching up to 150% of target.' },
  rcm: { title: 'Why RCM Firms Choose Us', reasons: ['Intent-first qualification, not volume lead lists', 'Behavioral filtering of price-shoppers and job-seekers', 'CRM-routed, sales-accepted opportunity tracking', 'Closed-loop attribution from ad click to signed practice'], proof: 'Wasted sales conversations cut by up to 58% with behavior-driven qualification.' },
  fnb: { title: 'Why F&B Brands Partner With Us', reasons: ['Outlet-level local SEO and Google Business Profiles', 'Geofenced, peak-hour ad scheduling', 'Direct ordering funnels over aggregator margins', 'Automated WhatsApp loyalty and win-back loops'], proof: 'Localized funnels driving up to a 71% lift in nearby order conversion.' },
  retail: { title: 'Why Retailers Work With Us', reasons: ['Transaction-intent targeting, not vanity reach', 'Checkout-friction audits and A/B tested pages', 'Geofenced ads that drive real store footfall', 'Abandoned-cart recovery and lifecycle remarketing'], proof: 'Precision conversion engines lifting checkout conversion by up to 44%.' },
}

// ── Who We Work With ─────────────────────────────────────────────────────────
export const partnersContent: Record<VerticalType, { title: string; sub: string; bestFor: string[]; notFor: string[] }> = {
  general: { title: 'Who We Work Best With', sub: 'Clarity on our ideal partnership', bestFor: ['Universities, institutions, and complex organizations', 'Healthcare, professional services, and trust-led businesses', 'Teams focused on long-term brand and conversion quality'], notFor: ['Organizations chasing cheap leads or short-term spikes'] },
  education: { title: 'Who This Is Built For', sub: 'Clarity of our higher education ICP', bestFor: ['Universities & Deemed Universities', 'Autonomous Institutions & Large Colleges', 'Institutions focused on long-term brand + enrollment quality'], notFor: ['Institutions looking only for cheap leads or short-term campaigns'] },
  film: { title: 'Who We Partner With', sub: 'Clarity on our cinematic scope', bestFor: ['Producers and directors seeking opening weekend predictability', 'Film marketing heads wanting real-time sentiment diagnostics', 'Production houses releasing theatrical or high-budget OTT films'], notFor: ['Teams looking only for organic social spamming without spend analysis'] },
  rcm: { title: 'Ideal Practice Partners', sub: 'Firms that gain the most efficiency', bestFor: ['Revenue Cycle Management and medical billing firms', 'Credentialing and prior authorization specialists', 'Healthcare service providers selling complex, trust-based solutions'], notFor: ['Firms wanting high volumes of raw practitioner calls without qualifying practice scale'] },
  fnb: { title: 'Ideal Food & Beverage Partners', sub: 'F&B brands engineered to scale', bestFor: ['Quick Service Restaurants (QSR) & cafe chains', 'Casual and fine dining restaurants with seasonal peak demand', 'Multi-location bakeries, dessert brands, & cloud kitchen chains'], notFor: ['Single-seat roadside eateries with no online reservation or pickup delivery setup'] },
  retail: { title: 'Ideal Retail Brand Partners', sub: 'Retailers who want growth, not guesswork', bestFor: ['E-commerce and DTC retail brands wanting direct digital checkouts', 'Brick-and-mortar retail stores looking to increase geofenced physical footfall', 'Retail teams looking to scale marketing with absolute clarity and ROI control'], notFor: ['Drop shippers or brands relying solely on third-party marketplace discount sales'] },
}

// ── Engagement ───────────────────────────────────────────────────────────────
export const engagementContent: Record<VerticalType, { title: string; sub: string; steps: { title: string; desc: string }[]; bottom: string }> = {
  general: { title: 'How Engagement Typically Begins', sub: 'A structured, consultative approach every time', steps: [{ title: 'Intelligence & Diagnostics Phase', desc: 'Understanding your current state, market gaps, and clear opportunities.' }, { title: 'Strategy & Roadmap Presentation', desc: 'Clear, actionable recommendations grounded in data and intent signals.' }, { title: 'Phased Execution', desc: 'Systematic implementation of branding and demand systems with checkpoints.' }, { title: 'Continuous Optimization & Reporting', desc: 'Monthly insights, key learning, and performance evolution of your strategies.' }], bottom: 'No blind spends. No random execution.' },
  education: { title: 'How We Typically Start', sub: 'High-predictability university admissions launch', steps: [{ title: '1. Intelligence & Diagnostics (30 Days)', desc: 'Deconstruct current university brand perception, competitor gaps, and regional student query patterns.' }, { title: '2. Strategy & Roadmap Presentation', desc: 'Institutional positioning roadmap and custom admission funnel diagnostics layout.' }, { title: '3. Phased Execution', desc: 'Launch coordinated institutional branding campaigns paired with program-led admissions marketing.' }, { title: '4. Monthly Reporting & Optimization', desc: 'Continuous tracking of enquiries to paid applications and counseling conversion rates.' }], bottom: 'No blind spends. No random campaigns.' },
  film: { title: 'How Cinematic Campaigns Launch', sub: 'Stage 0 to 6 chronological promotion timeline', steps: [{ title: 'Stage 0-1: Intake & Cast Analysis (Day 1–15)', desc: 'Film intake, risk mapping, genre baseline benchmarking, Cast Power Index, and region priority mapping.' }, { title: 'Stage 2-3: Segmentation & Blueprinting (Day 15–30)', desc: 'Delineate primary ticket buyers vs social amplifiers. Sequence teasers, trailers, songs, and region-specific creatives.' }, { title: 'Stage 4-5: Active Campaign Launch (Launch Phase)', desc: 'Paid media execution, A/B test hooks, data-led creator selections, and live producer dashboard setup.' }, { title: 'Stage 6: Post-Release Intelligence', desc: 'Audit box office outcomes, regional demand accuracy, and archive audience metrics for the next film.' }], bottom: 'No PPT decks. Only live box office momentum data.' },
  rcm: { title: 'How RCM Growth Funnels Align', sub: 'Converting practitioner searches to sales meetings', steps: [{ title: '1. Practice Intent Diagnostics', desc: 'Identify healthcare practice sizes and practitioner search behaviors in target specialties.' }, { title: '2. Qualification Pathway Setup', desc: 'Deploy behavioral tracking on medical billing pricing and complex RCM service pages.' }, { title: '3. CRM Routing Webhook Setup', desc: 'Sync real-time practitioner intent cues directly to Zoho, Salesforce, or HubSpot sales queues.' }, { title: '4. Closed-Loop Performance Audits', desc: 'Analyze which campaign channels deliver practicing decision-makers instead of job seekers.' }], bottom: 'We align marketing data with absolute sales team clarity.' },
  fnb: { title: 'How Local Diner Funnels Activate', sub: 'Capturing restaurant discovery volume locally', steps: [{ title: '1. Local SEO & GBP Keyword Audit', desc: 'Optimize Google Business Profile category tagging and geofenced menu keywords.' }, { title: '2. Peak Demand Ad Deployments', desc: 'Set up geofenced search and social ads scheduled specifically around regional peak dining times.' }, { title: '3. Direct Ordering Channels setup', desc: 'Configure outlet customized landing pages with chatbot-driven pickup, delivery or table booking.' }, { title: '4. Loyalty Remarketing setups', desc: 'Deploy automated SMS/WhatsApp remarketing loyalty loops to drive customer repeat ordering rate.' }], bottom: 'Turn nearby hungry searches into loyal, repeat customers.' },
  retail: { title: 'How Retail Campaigns Convert', sub: 'Precision conversion and footfall acceleration pipelines', steps: [{ title: '1. Proximity Purchase Query Audits', desc: 'Map purchase-ready transactional keywords inside target brick-and-mortar outlet radiuses.' }, { title: '2. Store Locator & Catalog Optimize', desc: 'Deploy high-converting landing pages and DTC checkout forms minimizing purchase friction.' }, { title: '3. Omnichannel Proximity geoads', desc: 'Run precision geofenced ads to push searchers directly to online checkout or physical walk-ins.' }, { title: '4. Abandoned Cart recovery config', desc: 'Configure dynamic remarketing catalogs and automated cart abandonment remarketing journeys.' }], bottom: "Sustainable retail growth isn't doing more—it's doing what works." },
}

// ── Final CTA ────────────────────────────────────────────────────────────────
export const ctaContent: Record<VerticalType, { title: string; sub: string; btn1: string; btn2: string }> = {
  general: { title: 'Build a Growth System That Thinks Before It Acts', sub: "Let's explore how intelligence can transform your growth trajectory.", btn1: 'Request an Intelligence Preview', btn2: 'Schedule a Conversation' },
  education: { title: "Let's Build a Predictable Growth & Reputation System", sub: 'Ready to transform your university admission funnel and institutional positioning?', btn1: 'Request a University Intelligence Preview', btn2: 'Schedule a Conversation' },
  film: { title: 'Launch Your Next Film With Predictable Data', sub: 'Ready to stop guessing regional pull and start driving opening box office velocity?', btn1: 'Get a Film Promotion Blueprint', btn2: 'Schedule a Consultation' },
  rcm: { title: 'Ready to Build a Smarter Growth Engine?', sub: "Let's talk about building a billing marketing system where sales reps speak less—and close more.", btn1: 'Request an RCM Funnel Diagnostic', btn2: 'Schedule a Conversation' },
  fnb: { title: 'Turn Hungry Searches Into Loyal Customers', sub: 'Ready to optimize your Google Business Profiles and geofenced paid ads to drive walk-ins?', btn1: 'Request F&B Marketing Audit', btn2: 'Schedule a Conversation' },
  retail: { title: 'Ready to Turn Retail Marketing Into Measurable Growth?', sub: "Let's build an omnichannel conversion strategy that delivers actual transactional sales—not vanity excuses.", btn1: 'Request Omnichannel Retail Audit', btn2: 'Schedule a Conversation' },
}

// ── Services ────────────────────────────────────────────────────────────────
export interface ServiceItem {
  category: string
  items: string[]
}

export interface ServicesContentBlock {
  title: string
  sub: string
  services: ServiceItem[]
  bottom: string
}

export const servicesContent: Record<VerticalType, ServicesContentBlock> = {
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

// ── Intelligence Model ───────────────────────────────────────────────────────
export interface ModelLayer {
  number: string
  title: string
  analyze: string[]
  outcome: string
}

export interface ModelContentBlock {
  title: string
  sub: string
  desc: string
  layers: ModelLayer[]
}

export const modelContent: Record<VerticalType, ModelContentBlock> = {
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

// ── Features Content ─────────────────────────────────────────────────────────
export interface FeatureCardCopy {
  metric?: string
  title: string
  desc: string
}

export interface FeaturesContentBlock {
  title: string
  subtitle: string
  card1: FeatureCardCopy
  card2: FeatureCardCopy
  card3: FeatureCardCopy
  card4: FeatureCardCopy
  card5: FeatureCardCopy
}

export const featuresContent: Record<VerticalType, FeaturesContentBlock> = {
  general: {
    title: 'Built for Outcomes, Not Vanity',
    subtitle: 'Where intelligence meets execution',
    card1: { metric: '94', title: 'Forecast Confidence', desc: 'Demand and intent modeling before a single rupee is scaled.' },
    card2: { title: 'Unified Signal Layer', desc: 'CRM, ads and automation data consolidated into one decision view.' },
    card3: { title: 'Conversion Logic', desc: 'Funnel design that turns interest into intent into outcomes.' },
    card4: { title: 'Always-On Reporting', desc: 'Monthly insight loops, not quarterly guesswork.' },
    card5: { title: 'Outcome Accountability', desc: 'We measure pipeline and revenue, not impressions.' }
  },
  education: {
    title: 'A Structured Admissions Growth Engine',
    subtitle: 'From fragmented campaigns to predictable enrollment',
    card1: { metric: '280', title: 'More Qualified Leads', desc: '2.8 times the lead volume in a single admission cycle.' },
    card2: { title: 'Intent-Qualified Funnel', desc: 'Smart forms scoring rank, program interest and timeline.' },
    card3: { title: '10+ Touchpoint Nurturing', desc: 'WhatsApp and email journeys that stay top-of-mind for five months.' },
    card4: { title: 'Counsellor Efficiency', desc: 'High-intent time raised from 38% to 74%.' },
    card5: { title: 'Brand and Recall', desc: '3.7 times the social following with proof-driven storytelling.' }
  },
  film: {
    title: 'Promotion as a Precision System',
    subtitle: 'Opening-weekend velocity, engineered',
    card1: { metric: '150', title: 'Of Opening Target', desc: 'Campaigns tracked and scaled against live regional demand.' },
    card2: { title: 'Cast Power Index', desc: 'Star pull measured and mapped, never assumed.' },
    card3: { title: 'Regional Priority Maps', desc: 'Dubbing and city-level strategy, not generic creatives.' },
    card4: { title: 'Trailer Velocity Tracking', desc: 'Drop-by-drop momentum and sentiment monitoring.' },
    card5: { title: 'Live Producer Dashboards', desc: 'Active control rooms replace post-release decks.' }
  },
  rcm: {
    title: 'Lead Quality Over Lead Volume',
    subtitle: 'Sales speaks less and closes more',
    card1: { metric: '58', title: 'Less Wasted Sales Time', desc: 'Behavioral filtering removes price-shoppers and job-seekers.' },
    card2: { title: 'Practice-Size Targeting', desc: 'Geofenced campaigns aligned to real commercial intent.' },
    card3: { title: 'Intent Scoring', desc: 'Dwell, return and buy-intent signals qualify every lead.' },
    card4: { title: 'CRM Routing', desc: 'Sales-accepted opportunities synced to Zoho, HubSpot or Salesforce.' },
    card5: { title: 'Closed-Loop Attribution', desc: 'From first ad click to signed practice.' }
  },
  fnb: {
    title: 'Turn Hungry Searches Into Diners',
    subtitle: 'Local pull, engineered outlet by outlet',
    card1: { metric: '71', title: 'Local Order Lift', desc: 'Geofenced funnels capture nearby intent at peak hours.' },
    card2: { title: 'GBP and Local SEO', desc: 'Cuisine-tagged profiles built to rank locally.' },
    card3: { title: 'Peak-Hour Ads', desc: 'Spend scheduled around real dining demand windows.' },
    card4: { title: 'Direct Ordering', desc: 'Own funnels that protect you from aggregator margins.' },
    card5: { title: 'Loyalty Loops', desc: 'Automated WhatsApp win-back and repeat-order journeys.' }
  },
  retail: {
    title: 'Marketing That Actually Sells',
    subtitle: 'Attention converted into checkouts',
    card1: { metric: '44', title: 'Checkout Conversion Lift', desc: 'Transaction-intent targeting over vanity reach.' },
    card2: { title: 'Proximity Intent', desc: 'Buyer location and store-radius signals drive spend.' },
    card3: { title: 'Friction Audits', desc: 'Checkout flows A/B tested to remove drop-off triggers.' },
    card4: { title: 'Omnichannel Footfall', desc: 'Geofenced ads that pull searchers into stores.' },
    card5: { title: 'Cart Recovery', desc: 'Dynamic remarketing and abandoned-cart automation.' }
  }
}

// ── Interactive Features Content ──────────────────────────────────────────────
export interface InteractiveFeaturesCopy {
  card1: { title: string; desc: string }
  card2: { title: string; desc: string }
  card3: { desc: string }
}

export const interactiveFeaturesContent: Record<VerticalType, InteractiveFeaturesCopy> = {
  general: {
    card1: { title: "Live Spend Simulator", desc: "Model how budget translates into qualified pipeline before you commit." },
    card2: { title: "Scenario Planning", desc: "Compare allocations and watch projected outcomes update in real time." },
    card3: { desc: "Projections are directional estimates based on benchmark performance, not guarantees." }
  },
  education: {
    card1: { title: "Admissions Simulator", desc: "See how budget maps to sourced admissions and counselling intent." },
    card2: { title: "Enrollment Forecasting", desc: "Project application volume and value as you adjust spend." },
    card3: { desc: "Estimates are based on category benchmarks and prior campaign performance." }
  },
  film: {
    card1: { title: "Promotion Simulator", desc: "Model reach, buzz and regional velocity against promo spend." },
    card2: { title: "Box-Office Scenarios", desc: "Forecast opening momentum as budget shifts across regions." },
    card3: { desc: "Projections are directional and depend on title, cast and release window." }
  },
  rcm: {
    card1: { title: "Pipeline Simulator", desc: "See qualified practices and intent as acquisition spend changes." },
    card2: { title: "Sales Efficiency Forecast", desc: "Model how filtering lifts sales-accepted opportunities." },
    card3: { desc: "Estimates assume behavior-driven qualification is in place." }
  },
  fnb: {
    card1: { title: "Footfall Simulator", desc: "Model nearby orders and walk-ins against local ad spend." },
    card2: { title: "Peak-Hour Scenarios", desc: "See order volume shift as you schedule around demand." },
    card3: { desc: "Projections vary by outlet density, cuisine and location." }
  },
  retail: {
    card1: { title: "Conversion Simulator", desc: "Model checkouts and footfall against media spend." },
    card2: { title: "ROAS Scenarios", desc: "See revenue and repeat-rate projections update live." },
    card3: { desc: "Estimates are directional and depend on category and pricing." }
  }
}

// ── Mockup Section Content ────────────────────────────────────────────────────
export interface MockupSectionCopy {
  title: string
  subtitle: string
  desc: string
}

export const mockupSectionContent: Record<VerticalType, MockupSectionCopy> = {
  general: {
    title: "One Command Center for Growth",
    subtitle: "The GeoDisha Intelligence Platform",
    desc: "Demand signals, market sentiment and every touchpoint consolidated into a single decision hub, so you always know where to invest, how much, and why."
  },
  education: {
    title: "Your Admissions Control Room",
    subtitle: "Enrollment Telemetry, Unified",
    desc: "Track enquiries from high-intent search through automated WhatsApp journeys to final counsellor conversions, with every stage visible in one place."
  },
  film: {
    title: "The Box-Office War Room",
    subtitle: "Sentiment and Velocity Diagnostics",
    desc: "Monitor regional buzz, trailer drop velocity and actor sentiment to reallocate spend in real time, not after the weekend is lost."
  },
  rcm: {
    title: "The RCM Acquisition Hub",
    subtitle: "Intent Before Outreach",
    desc: "Qualify practitioners and billing managers automatically on commercial intent before routing the best opportunities to sales."
  },
  fnb: {
    title: "The Footfall Command Hub",
    subtitle: "Local Demand, Mapped",
    desc: "Index search intent around every outlet to drive nearby footfall and loyal, recurring checkouts."
  },
  retail: {
    title: "The Conversion Operations Hub",
    subtitle: "From Proximity to Purchase",
    desc: "Bridge proximity-search signals with checkout audits and geofenced visits for measurable omnichannel revenue."
  }
}


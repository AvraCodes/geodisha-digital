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
    statVal: '150+', statLabel: 'Growth Systems Delivered', statBar: '98%',
    stat1Val: 'Analytics', stat1Label: 'Driven Execution', stat2Val: 'Intelligence led', stat2Label: 'Brand Strategy', stat3Val: '100%', stat3Label: 'Predictable',
  },
  education: {
    badge: 'HIGHER EDUCATION GROWTH & ADMISSIONS',
    headline: ['University Growth', 'Built on credibility'],
    desc: ['Universities don\'t struggle with marketing — they struggle with predictability, perception, and conversion.', 'We are an analytics-backed growth and branding partner for universities — helping institutions turn visibility into credibility and enquiries into enrollments.', 'We don\'t just run admission campaigns. We construct intelligent, unified recruitment engines.'],
    cta1: 'Request Intelligence Preview', cta1Href: '#contact', cta2: 'Explore Admissions Model', cta2Href: '#intelligence-model',
    statVal: '45+', statLabel: 'Institutions Scaled', statBar: '95%',
    stat1Val: 'Verified', stat1Label: 'Enrollment Lift', stat2Val: 'Positioning', stat2Label: 'Authority Setup', stat3Val: 'Zero', stat3Label: 'Cheap Leads',
  },
  film: {
    badge: 'CINEMATIC ENTERTAINMENT PROMOTION',
    headline: ['Predictable Velocity', 'For Film & Media'],
    desc: ['Most film promotions fail because money is spent before knowing demand, and star power is assumed rather than measured.', 'We turn movie marketing into a high-precision, live data-led promotion system, maximizing opening weekend velocity and streaming performance.', 'From teaser drop velocity to regional priority maps, we replace PPT summaries with active dashboard control.'],
    cta1: 'Get Intake Blueprint', cta1Href: '#contact', cta2: 'See 6-Stage Strategy', cta2Href: '#intelligence-model',
    statVal: '20M+', statLabel: 'Audience Reach Measured', statBar: '88%',
    stat1Val: 'Real-time', stat1Label: 'Sentiment Maps', stat2Val: 'Velocity', stat2Label: 'Drop Control', stat3Val: '99%', stat3Label: 'Precision ROI',
  },
  rcm: {
    badge: 'HEALTHCARE & RCM DEMAND SYSTEMS',
    headline: ['Lead Quality', 'For Medical Billing'],
    desc: ['Healthcare service companies don\'t have a lead problem — they have a lead quality and sales efficiency problem.', 'We help medical billing and RCM firms replace volume campaigns with behavior-driven qualification systems.', 'Ensure your sales team only speaks to healthcare practitioners and practice managers who are qualified, informed, and serious.'],
    cta1: 'Request RCM Diagnostic', cta1Href: '#contact', cta2: 'Explore RCM Funnel', cta2Href: '#intelligence-model',
    statVal: '3.5x', statLabel: 'Sales Efficiency Gain', statBar: '92%',
    stat1Val: 'Qualified', stat1Label: 'Decision Makers', stat2Val: 'Zero', stat2Label: 'Price Shoppers', stat3Val: '100%', stat3Label: 'CRM Synced',
  },
  fnb: {
    badge: 'FOOD & BEVERAGE LOCAL FOOTFALL',
    headline: ['Turn Hungry Searches', 'Into Loyal Diners'],
    desc: ['Restaurants don\'t just compete on taste anymore — they compete on local visibility, convenience, and digital presence.', 'We help food & beverage chains drive local footfall, increase online orders, and build lasting customer loyalty.', 'Our solutions index local search demand to reach hungry customers exactly when they are ready to order.'],
    cta1: 'Request SEO Audit', cta1Href: '#contact', cta2: 'See Menu Campaigns', cta2Href: '#intelligence-model',
    statVal: '4.2x', statLabel: 'Local Discovery Increase', statBar: '96%',
    stat1Val: 'Local SEO', stat1Label: 'Presence Maxed', stat2Val: 'Repeat', stat2Label: 'Customer Growth', stat3Val: 'Zero', stat3Label: 'Wasted Ad Spend',
  },
  retail: {
    badge: 'RETAIL CONVERSION OPTIMIZATION',
    headline: ['Retail Marketing', 'That Actually Sells'],
    desc: ['Visibility doesn\'t pay the bills. Sales do. At GeoDisha, we stop general retail marketing noise and start converting.', 'Using behavioral signals and location intelligence, we guide customers from digital attention straight to checkout and physical stores.', 'No vanity metrics, no guesswork. Just precision retail marketing engineered to drive transactional growth.'],
    cta1: 'Request Retail Audit', cta1Href: '#contact', cta2: 'Explore Retail Metrics', cta2Href: '#intelligence-model',
    statVal: '280%', statLabel: 'Average ROAS Lift', statBar: '97%',
    stat1Val: 'Conversion', stat1Label: 'First Thinking', stat2Val: 'Offline', stat2Label: 'Store Footfall', stat3Val: '100%', stat3Label: 'Measurable',
  },
}

// ── Platform Preview ─────────────────────────────────────────────────────────
export const previewContent: Record<VerticalType, { badge: string; title: string; desc: string }> = {
  general: { badge: 'Intelligence Command', title: 'Every decision backed by real intelligence', desc: 'One unified system connecting demand signals, lead behavior, channel performance, and conversion outcomes—in real time.' },
  education: { badge: 'Admissions Control Center', title: 'Every admission backed by real intelligence', desc: 'One unified command dashboard connecting program demand mapping, applicant lifecycle qualification, and counseling team readiness—in real time.' },
  film: { badge: 'Cinematic Velocity Monitor', title: 'Opening weekend velocity backed by live sentiment', desc: 'Live diagnostics for directors & producers tracking trailer velocity, regional audience heatmaps, and spend efficiency—without PPT decks.' },
  rcm: { badge: 'RCM Diagnostics Suite', title: 'Practice acquisition backed by behavioral analytics', desc: 'Pre-sales diagnostic system verifying billing practice size, practitioner commercial intent, and closed-loop Zoho/HubSpot pipeline growth.' },
  fnb: { badge: 'F&B Order Engine', title: 'Local food orders backed by radius discovery', desc: 'Unified local performance dashboard mapping Google Business Profile actions, peak-hour ad conversions, and repeat customer ordering loops.' },
  retail: { badge: 'Omnichannel Conversion Command', title: 'Checkout transactions backed by location intelligence', desc: 'Omnichannel conversion-first metrics displaying e-commerce checkout velocities, geofenced store visits, and ad ROAS mapping—in real time.' },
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
  film: { title: 'Why Film Teams Work With Us', reasons: ['Live analytics-led film promotion models', 'Deep box office and OTT streaming demand tracking', 'Vetted actor-crew-demographic performance indices', 'Opening box office velocity focus—not just trailer views'], proof: 'Star sentiment metrics, regional prioritizations, and live promotion charts live here.' },
  rcm: { title: 'Why RCM Leaders Trust Us', reasons: ['Analytics-driven medical practice filters', 'Deep understanding of complex healthcare provider lifecycles', 'Advanced API mapping between CRM systems & ad channels', 'Lead-readiness scoring designed to maximize sales time'], proof: 'Medical billing pipelines, practice manager intent triggers, and sales efficiency statistics live here.' },
  fnb: { title: 'Why Restaurant Brands Partner With Us', reasons: ['Precision local radius demand analysis and GBP optimization', 'Deep menu-driven ordering funnel mapping', 'Customer retention and brand repeat ordering systems', 'Direct order growth and restaurant seat conversion metrics'], proof: 'Cuisine search trends, geofenced ad impressions, and direct checkout growth metrics live here.' },
  retail: { title: 'Why Retailers Scale With Us', reasons: ['Precision location intelligence and buyer geofencing', 'Closed-loop digital-to-physical store conversion tracking', 'Advanced e-commerce remarketing & cart LTV lifecycles setup', 'ROAS (Return on Ad Spend) and checkout conversion focus'], proof: 'Transactional retail maps, cart recovery lifts, and offline footfall metrics live here.' },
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
    title: 'Platform Capabilities',
    subtitle: 'High-Impact Performance Architecture',
    card1: { metric: '100%', title: 'Closed-Loop Attribution', desc: 'Verify exact spend-to-revenue pathways down to sales accepted opportunities.' },
    card2: { title: 'Signal-First Tracking', desc: 'We capture active user dwell-time and return behaviors to qualify true intent before routing to sales.' },
    card3: { title: 'Live Performance Dashboards', desc: 'Replace static slide decks with dynamic dashboard control tracking customer lifecycles.' },
    card4: { title: 'Zero Vanity Metrics', desc: 'Eliminate price-shoppers and garbage inquiries by scoring commercial intent before triggering sales alerts.' },
    card5: { title: 'Precision Audience Mapping', desc: 'Direct intent routing that connects highly qualified buyers with your specialized solutions.' }
  },
  education: {
    title: 'Admissions Capabilities',
    subtitle: 'Predictable Recruitment Architecture',
    card1: { metric: '100%', title: 'Verified Enrollment Lift', desc: 'Eliminate cheap database sweeps. Target and enroll students with genuine academic fit.' },
    card2: { title: 'Program-Level Pull', desc: 'Observe state and city-wise program demand to align admissions budget with active student interest.' },
    card3: { title: 'Live Application Tracker', desc: 'Real-time dashboard charting enquiry to paid application velocity and enrollment stages.' },
    card4: { title: 'Authority Positioning', desc: 'Establish Dean, VC, and research visibility to stand out in competitive program categories.' },
    card5: { title: 'Immediate Counselor Routing', desc: 'Trigger counselor alerts with full prospect context when intent scores cross critical admission thresholds.' }
  },
  film: {
    title: 'Cinematic Velocity Capabilities',
    subtitle: 'Opening Weekend Acceleration Engine',
    card1: { metric: '100%', title: 'Intake Pull Indexing', desc: 'Vet cast and crew audience overlap to prioritize geofenced paid regional budgets before release.' },
    card2: { title: 'Sentiment Analysis', desc: 'Observe real-time social sentiment signals to adjust campaign hooks and assets during the promotion cycle.' },
    card3: { title: 'Velocity-Driven Campaigns', desc: 'Automate teaser, song, trailer, and reel drop campaigns to compound online ticket buzz.' },
    card4: { title: 'Vetted Creator Mapping', desc: 'Perform data-vetted influencer campaigns to map creator outreach to verified regional ticket sales.' },
    card5: { title: 'Ticket Buyer Segmentation', desc: 'Distinguish active theater-goers from passive social media followers to optimize target campaigns.' }
  },
  rcm: {
    title: 'Healthcare Sales Capabilities',
    subtitle: 'Practitioner Intent Architecture',
    card1: { metric: '100%', title: 'Decision Maker Qualified', desc: 'Connect exclusively with practice managers and billing heads pre-vetted for practice-type and volume.' },
    card2: { title: 'Dwell-Time RCM Profiling', desc: 'Observe returning behaviors on service pages to profile practitioners actively seeking billing optimization.' },
    card3: { title: 'Cycle Reduction Tracking', desc: 'Live dashboard charting practice lead progression from pricing exploration to secure webhook CRM sync.' },
    card4: { title: 'HIPAA-Aligned Routing', desc: 'Construct secure, encrypted pipelines that routing qualified opportunities directly to Salesforce or Zoho.' },
    card5: { title: 'Billing Consultation Match', desc: 'Trigger practice consultant alerts with complete practice diagnostics for first-contact resonance.' }
  },
  fnb: {
    title: 'Local Discovery Capabilities',
    subtitle: 'Diner Acquisition Engine',
    card1: { metric: '4.2x', title: 'GBP Visibility Lift', desc: 'Index cuisine and menu tags directly to drive Google Business Profile discovery near me.' },
    card2: { title: 'Geofenced Peak Ads', desc: 'Deliver programmatic local ads during dinner hours, tailored by weather and local traffic variables.' },
    card3: { title: 'Direct Order Pipelines', desc: 'Minimize third-party aggregator margins with restaurant customized, high-conversion reservation funnels.' },
    card4: { title: 'Active Rating Reputation', desc: 'Trigger SMS and WhatsApp checkout hooks to generate and publish positive local diner reviews.' },
    card5: { title: 'Diner Frequency Retention', desc: 'Observe diner frequency and repeat order lifecycles to deploy loyalty remarketing automation.' }
  },
  retail: {
    title: 'Omnichannel Brand Capabilities',
    subtitle: 'Revenue-First Brand Operations',
    card1: { metric: '280%', title: 'Average ROAS Lift', desc: 'Replace vanity engagement with localized transactional sales online and offline.' },
    card2: { title: 'Footfall Intent Mapping', desc: 'Attribute online geofenced ad spend directly to brick-and-mortar retail store checkins.' },
    card3: { title: 'Cart Abandonment Audits', desc: 'Diagnose checkout friction points and deploy behavior-triggered catalog offers automatically.' },
    card4: { title: 'Inventory-Ad Sync', desc: 'Dynamically scale paid channel budgets based on real-time local branch item inventory volumes.' },
    card5: { title: 'Dynamic Product Display', desc: 'Remarket to high-dwell-time product explorers with automated tailwind email and SMS alerts.' }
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
    card1: { title: "Real-time Intent Tracking", desc: "Advanced behavioral capture. Instantly identify your highest-value accounts active now." },
    card2: { title: "Attribution Calendars", desc: "Marketing touchpoint sequencer. Map exact paths from first touch to closed revenue." },
    card3: { desc: "Smart account prioritization with automated sales alerts for immediate outbound routing." }
  },
  education: {
    card1: { title: "Regional Demand Mapping", desc: "Geofenced student intent. Instantly locate regions with emerging interest for specific degrees." },
    card2: { title: "Admissions Scheduling", desc: "Direct counselor sync. Schedule immediate follow-up callbacks with highly qualified applicants." },
    card3: { desc: "Smart program-matching engine with automated notification queues for counsellor outreach." }
  },
  film: {
    card1: { title: "Regional Hype Geofencing", desc: "Track sentiment velocity. Locate theater zones with explosive pre-booking interest." },
    card2: { title: "Programmatic Drop Schedule", desc: "Teaser and song sequencing. Schedule programmatic asset launches to peak on opening day." },
    card3: { desc: "Smart creator retargeting engine with automated booking prompts for high-intent ticket buyers." }
  },
  rcm: {
    card1: { title: "Practice Proximity Intel", desc: "Target local practices. Pinpoint healthcare facilities searching for billing optimization." },
    card2: { title: "Consultation Schedules", desc: "Practitioner-convenient calendars. Secure billing discovery sessions directly inside practitioner CRM workflows." },
    card3: { desc: "Smart practice diagnostics platform with automated compliance checks for practitioner onboarding." }
  },
  fnb: {
    card1: { title: "Diner Location Geofencing", desc: "Local search capture. Instantly reach prospective diners within a 3-mile store radius." },
    card2: { title: "Peak Dining Bookings", desc: "Automated dining reservations. Schedule dinner seats and capture pre-orders dynamically." },
    card3: { desc: "Smart guest loyalty engine with automated promotional alerts tailored to dine-in history." }
  },
  retail: {
    card1: { title: "Omnichannel Footfall Radar", desc: "Connect online ads to store visits. Track customers moving from search to real-world checkouts." },
    card2: { title: "Restock Scheduling", desc: "Inventory-triggered ad calendars. Schedule ad budget spikes automatically when inventory is verified." },
    card3: { desc: "Smart customer value optimization with automated catalog recommendations based on cart logs." }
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
    title: "Unified Intelligence Hub",
    subtitle: "Platform Command Center",
    desc: "Replace disconnected tools with a single source of truth. The GeoDisha dashboard consolidates behavioral signals, geofenced attribution models, and conversion pathways. Run programmatic adjustments automatically based on real-time cohort value scores."
  },
  education: {
    title: "Admissions & Counseling Radar",
    subtitle: "Interactive Enrollment Monitor",
    desc: "Track student enquiries, counselors' response times, and application stages in a unified lifecycle command panel. Identify counselor bottlenecks instantly and orchestrate automated sequences to capture student interest before competitors do."
  },
  film: {
    title: "Box Office Momentum Panel",
    subtitle: "Opening Weekend Acceleration Engine",
    desc: "Monitor regional booking traction, trailer drop velocity, and live influencer ticket-correlation metrics. Automatically scale regional paid ad budgets across targeted cities to ensure maximum seat occupancy during key pre-release cycles."
  },
  rcm: {
    title: "Practitioner Intake & CRM Sync",
    subtitle: "HIPAA-Aligned Sales Platform",
    desc: "Observe medical practitioner actions, billing diagnostics submissions, and practice profiling metrics securely. Route validated practice inquiries directly to specialized billing consultants while maintaining strict data pipelines."
  },
  fnb: {
    title: "Peak Dining Discovery Command",
    subtitle: "Diner Acquisition & Loyalty Hub",
    desc: "Control your local geofencing limits, diner dining histories, and SMS/WhatsApp loyalty pushes from one dashboard. Measure restaurant table utilization and geofenced search-to-table return-on-ad-spend in real time."
  },
  retail: {
    title: "Omnichannel Inventory & Ad Sync",
    subtitle: "Revenue-First Retail Operations",
    desc: "Verify physical store footfall counts, digital cart conversions, and geofenced branch product availability. Automatically direct online search traffic straight to physical checkouts while driving local inventory velocity."
  }
}


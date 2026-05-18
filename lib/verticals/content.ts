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

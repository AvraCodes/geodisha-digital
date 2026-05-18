'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Target,
  Crown,
  Star,
  Hexagon,
  Triangle,
  Command,
  Ghost,
  Gem,
  Cpu,
  Sparkles,
  BookOpen,
  Film,
  Activity,
  Utensils,
  ShoppingBag
} from 'lucide-react'
import { HoverButton } from '@/components/ui/hover-button'
import { TiltCard } from '@/components/ui/tilt-card'

type VerticalType = 'general' | 'education' | 'film' | 'rcm' | 'fnb' | 'retail'

const CLIENTS = [
  { name: 'Acme Corp', icon: Hexagon },
  { name: 'Quantum', icon: Triangle },
  { name: 'Command+Z', icon: Command },
  { name: 'Phantom', icon: Ghost },
  { name: 'Ruby', icon: Gem },
  { name: 'Chipset', icon: Cpu },
]

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
    <span className="text-base font-bold text-white sm:text-lg">{value}</span>
    <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-medium sm:text-[10px] text-balance text-center">
      {label}
    </span>
  </div>
)

const verticalsList = [
  { id: 'general', label: 'B2B/General', icon: Sparkles, color: 'text-orange-500' },
  { id: 'education', label: 'Universities', icon: BookOpen, color: 'text-amber-500' },
  { id: 'film', label: 'Film & Media', icon: Film, color: 'text-red-500' },
  { id: 'rcm', label: 'Healthcare & RCM', icon: Activity, color: 'text-orange-600' },
  { id: 'fnb', label: 'Food & Beverage', icon: Utensils, color: 'text-amber-600' },
  { id: 'retail', label: 'Retail Brands', icon: ShoppingBag, color: 'text-red-600' }
] as const

const heroContent = {
  general: {
    badge: 'ANALYTICS-DRIVEN DIGITAL STRATEGY',
    headline: ['Predictable Growth', 'Built on intelligence'],
    desc: [
      'Most organizations don’t struggle with marketing — they struggle with predictability, perception, and conversion.',
      'GeoDisha Digital is an analytics-backed growth partner that helps organizations design intelligence-led branding and demand systems—so visibility turns into credibility, and interest turns into outcomes.',
      'We don’t run campaigns in isolation. We build systems that make growth predictable.'
    ],
    cta1: 'See How It Works',
    cta1Href: '#intelligence-model',
    cta2: 'Explore Our Approach',
    cta2Href: '#approach',
    statVal: '150+',
    statLabel: 'Growth Systems Delivered',
    statBar: '98%',
    stat1Val: 'Analytics',
    stat1Label: 'Driven Execution',
    stat2Val: 'Intelligence led',
    stat2Label: 'Brand Strategy',
    stat3Val: '100%',
    stat3Label: 'Predictable'
  },
  education: {
    badge: 'HIGHER EDUCATION GROWTH & ADMISSIONS',
    headline: ['University Growth', 'Built on credibility'],
    desc: [
      'Universities don’t struggle with marketing — they struggle with predictability, perception, and conversion.',
      'We are an analytics-backed growth and branding partner for universities — helping institutions turn visibility into credibility and enquiries into enrollments.',
      'We don’t just run admission campaigns. We construct intelligent, unified recruitment engines.'
    ],
    cta1: 'Request Intelligence Preview',
    cta1Href: '#contact',
    cta2: 'Explore Admissions Model',
    cta2Href: '#intelligence-model',
    statVal: '45+',
    statLabel: 'Institutions Scaled',
    statBar: '95%',
    stat1Val: 'Verified',
    stat1Label: 'Enrollment Lift',
    stat2Val: 'Positioning',
    stat2Label: 'Authority Setup',
    stat3Val: 'Zero',
    stat3Label: 'Cheap Leads'
  },
  film: {
    badge: 'CINEMATIC ENTERTAINMENT PROMOTION',
    headline: ['Predictable Velocity', 'For Film & Media'],
    desc: [
      'Most film promotions fail because money is spent before knowing demand, and star power is assumed rather than measured.',
      'We turn movie marketing into a high-precision, live data-led promotion system, maximizing opening weekend velocity and streaming performance.',
      'From teaser drop velocity to regional priority maps, we replace PPT summaries with active dashboard control.'
    ],
    cta1: 'Get Intake Blueprint',
    cta1Href: '#contact',
    cta2: 'See 6-Stage Strategy',
    cta2Href: '#intelligence-model',
    statVal: '20M+',
    statLabel: 'Audience Reach Measured',
    statBar: '88%',
    stat1Val: 'Real-time',
    stat1Label: 'Sentiment Maps',
    stat2Val: 'Velocity',
    stat2Label: 'Drop Control',
    stat3Val: '99%',
    stat3Label: 'Precision ROI'
  },
  rcm: {
    badge: 'HEALTHCARE & RCM DEMAND SYSTEMS',
    headline: ['Lead Quality', 'For Medical Billing'],
    desc: [
      'Healthcare service companies don’t have a lead problem — they have a lead quality and sales efficiency problem.',
      'We help medical billing and RCM firms replace volume campaigns with behavior-driven qualification systems.',
      'Ensure your sales team only speaks to healthcare practitioners and practice managers who are qualified, informed, and serious.'
    ],
    cta1: 'Request RCM Diagnostic',
    cta1Href: '#contact',
    cta2: 'Explore RCM Funnel',
    cta2Href: '#intelligence-model',
    statVal: '3.5x',
    statLabel: 'Sales Efficiency Gain',
    statBar: '92%',
    stat1Val: 'Qualified',
    stat1Label: 'Decision Makers',
    stat2Val: 'Zero',
    stat2Label: 'Price Shoppers',
    stat3Val: '100%',
    stat3Label: 'CRM Synced'
  },
  fnb: {
    badge: 'FOOD & BEVERAGE LOCAL FOOTFALL',
    headline: ['Turn Hungry Searches', 'Into Loyal Diners'],
    desc: [
      'Restaurants don’t just compete on taste anymore — they compete on local visibility, convenience, and digital presence.',
      'We help food & beverage chains drive local footfall, increase online orders, and build lasting customer loyalty.',
      'Our solutions index local search demand to reach hungry customers exactly when they are ready to order.'
    ],
    cta1: 'Request SEO Audit',
    cta1Href: '#contact',
    cta2: 'See Menu Campaigns',
    cta2Href: '#intelligence-model',
    statVal: '4.2x',
    statLabel: 'Local Discovery Increase',
    statBar: '96%',
    stat1Val: 'Local SEO',
    stat1Label: 'Presence Maxed',
    stat2Val: 'Repeat',
    stat2Label: 'Customer Growth',
    stat3Val: 'Zero',
    stat3Label: 'Wasted Ad Spend'
  },
  retail: {
    badge: 'RETAIL CONVERSION OPTIMIZATION',
    headline: ['Retail Marketing', 'That Actually Sells'],
    desc: [
      'Visibility doesn’t pay the bills. Sales do. At GeoDisha, we stop general retail marketing noise and start converting.',
      'Using behavioral signals and location intelligence, we guide customers from digital attention straight to checkout and physical stores.',
      'No vanity metrics, no guesswork. Just precision retail marketing engineered to drive transactional growth.'
    ],
    cta1: 'Request Retail Audit',
    cta1Href: '#contact',
    cta2: 'Explore Retail Metrics',
    cta2Href: '#intelligence-model',
    statVal: '280%',
    statLabel: 'Average ROAS Lift',
    statBar: '97%',
    stat1Val: 'Conversion',
    stat1Label: 'First Thinking',
    stat2Val: 'Offline',
    stat2Label: 'Store Footfall',
    stat3Val: '100%',
    stat3Label: 'Measurable'
  }
}

const EducationSVG = () => (
  <svg viewBox="0 0 800 600" className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[90%] opacity-15 pointer-events-none select-none z-0 mix-blend-screen" fill="none">
    <circle cx="450" cy="300" r="220" stroke="url(#eduGrad)" strokeWidth="1.5" strokeDasharray="6,6" />
    <circle cx="450" cy="300" r="160" stroke="url(#eduGrad)" strokeWidth="1" />
    <path d="M280,420 L380,310 L480,340 L580,210 L680,230" stroke="url(#eduGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="380" cy="310" r="5" fill="#f97316" className="animate-pulse" />
    <circle cx="480" cy="340" r="5" fill="#fb923c" />
    <circle cx="580" cy="210" r="7" fill="#f97316" />
    <path d="M370,180 L530,180 L450,130 Z" stroke="url(#eduGrad)" strokeWidth="1.5" />
    <rect x="390" y="180" width="18" height="60" stroke="url(#eduGrad)" strokeWidth="1" />
    <rect x="441" y="180" width="18" height="60" stroke="url(#eduGrad)" strokeWidth="1" />
    <rect x="492" y="180" width="18" height="60" stroke="url(#eduGrad)" strokeWidth="1" />
    <rect x="360" y="240" width="180" height="10" stroke="url(#eduGrad)" strokeWidth="1.5" />
    <defs>
      <linearGradient id="eduGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
)

const FilmSVG = () => (
  <svg viewBox="0 0 800 600" className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[90%] opacity-15 pointer-events-none select-none z-0 mix-blend-screen" fill="none">
    <path d="M150,0 L380,600 L480,600 L710,0 Z" fill="url(#filmSpot)" opacity="0.3" />
    <rect x="300" y="150" width="300" height="300" rx="150" stroke="url(#filmGrad)" strokeWidth="1.5" strokeDasharray="12,4" />
    <circle cx="450" cy="300" r="60" stroke="url(#filmGrad)" strokeWidth="1.5" />
    <circle cx="450" cy="200" r="20" stroke="url(#filmGrad)" strokeWidth="1" />
    <circle cx="450" cy="400" r="20" stroke="url(#filmGrad)" strokeWidth="1" />
    <circle cx="350" cy="300" r="20" stroke="url(#filmGrad)" strokeWidth="1" />
    <circle cx="550" cy="300" r="20" stroke="url(#filmGrad)" strokeWidth="1" />
    <path d="M240,120 L220,120 L220,140" stroke="#f97316" strokeWidth="2.5" />
    <path d="M660,120 L680,120 L680,140" stroke="#f97316" strokeWidth="2.5" />
    <path d="M240,480 L220,480 L220,460" stroke="#f97316" strokeWidth="2.5" />
    <path d="M660,480 L680,480 L680,460" stroke="#f97316" strokeWidth="2.5" />
    <defs>
      <linearGradient id="filmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
      </linearGradient>
      <linearGradient id="filmSpot" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
)

const HealthcareSVG = () => (
  <svg viewBox="0 0 800 600" className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[90%] opacity-15 pointer-events-none select-none z-0 mix-blend-screen" fill="none">
    <path d="M150,300 L320,300 L335,270 L350,340 L365,220 L380,330 L395,290 L410,300 L680,300" stroke="url(#healthGrad)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="365" cy="220" r="5" fill="#f97316" className="animate-pulse" />
    <circle cx="350" cy="340" r="5" fill="#ef4444" />
    <line x1="220" y1="200" x2="320" y2="300" stroke="url(#healthGrad)" strokeWidth="0.75" strokeDasharray="4,4" />
    <line x1="580" y1="400" x2="410" y2="300" stroke="url(#healthGrad)" strokeWidth="0.75" strokeDasharray="4,4" />
    <circle cx="220" cy="200" r="22" stroke="url(#healthGrad)" strokeWidth="1" />
    <circle cx="580" cy="400" r="32" stroke="url(#healthGrad)" strokeWidth="1" />
    <path d="M213,200 L227,200 M220,193 L220,207" stroke="#f97316" strokeWidth="1.5" />
    <defs>
      <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
)

const FnBSVG = () => (
  <svg viewBox="0 0 800 600" className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[90%] opacity-15 pointer-events-none select-none z-0 mix-blend-screen" fill="none">
    <circle cx="450" cy="300" r="200" stroke="url(#fnbGrad)" strokeWidth="1" strokeDasharray="5,5" />
    <circle cx="450" cy="300" r="130" stroke="url(#fnbGrad)" strokeWidth="1" />
    <circle cx="450" cy="300" r="70" stroke="url(#fnbGrad)" strokeWidth="1.5" />
    <path d="M450,265 C435,265 425,277 425,290 C425,308 450,332 450,332 C450,332 475,308 475,290 C475,277 465,265 450,265 Z" stroke="url(#fnbGrad)" strokeWidth="2" />
    <circle cx="450" cy="288" r="7" stroke="url(#fnbGrad)" strokeWidth="1" />
    <defs>
      <linearGradient id="fnbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
)

const RetailSVG = () => (
  <svg viewBox="0 0 800 600" className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[90%] opacity-15 pointer-events-none select-none z-0 mix-blend-screen" fill="none">
    <rect x="250" y="160" width="380" height="280" rx="16" stroke="url(#retailGrad)" strokeWidth="1" strokeDasharray="4,4" />
    <circle cx="440" cy="300" r="90" stroke="url(#retailGrad)" strokeWidth="1.5" />
    <circle cx="440" cy="300" r="40" stroke="url(#retailGrad)" strokeWidth="0.75" />
    <path d="M415,260 L465,260 L480,360 L400,360 Z" stroke="url(#retailGrad)" strokeWidth="1.5" />
    <path d="M425,260 C425,235 455,235 455,260" stroke="url(#retailGrad)" strokeWidth="1.5" />
    <defs>
      <linearGradient id="retailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
)

const GeneralSVG = () => (
  <svg viewBox="0 0 800 600" className="absolute right-0 top-1/2 -translate-y-1/2 w-[70%] h-[90%] opacity-15 pointer-events-none select-none z-0 mix-blend-screen" fill="none">
    <path d="M200,150 L700,150 L700,450 L200,450 Z" stroke="url(#genGrad)" strokeWidth="0.75" strokeDasharray="10,10" />
    <line x1="200" y1="300" x2="700" y2="300" stroke="url(#genGrad)" strokeWidth="1" />
    <line x1="450" y1="150" x2="450" y2="450" stroke="url(#genGrad)" strokeWidth="1" />
    <circle cx="450" cy="300" r="10" fill="#f97316" className="animate-pulse" />
    <circle cx="450" cy="300" r="5" fill="#f97316" />
    <circle cx="300" cy="200" r="3" fill="#ef4444" />
    <circle cx="600" cy="400" r="3" fill="#ef4444" />
    <defs>
      <linearGradient id="genGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f97316" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ef4444" stopOpacity="0.15" />
      </linearGradient>
    </defs>
  </svg>
)

interface HeroProps {
  selectedVertical: VerticalType
}

export function Hero({ selectedVertical }: HeroProps) {
  const current = heroContent[selectedVertical]

  return (
    <div className="relative w-full min-h-screen bg-transparent text-white overflow-hidden font-sans pt-16 flex items-center">
      {/* SCOPED ANIMATIONS */}
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-fade-in {
          animation: fadeSlideIn 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
      `}</style>


      {/* Industry Themed Background Asset */}
      <div className="absolute inset-y-0 right-0 left-0 lg:left-auto w-full lg:w-[60%] pointer-events-none select-none z-0 overflow-hidden">
        {selectedVertical === 'general' && <GeneralSVG />}
        {selectedVertical === 'education' && <EducationSVG />}
        {selectedVertical === 'film' && <FilmSVG />}
        {selectedVertical === 'rcm' && <HealthcareSVG />}
        {selectedVertical === 'fnb' && <FnBSVG />}
        {selectedVertical === 'retail' && <RetailSVG />}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full pt-28 pb-12 sm:px-8 md:pt-32 md:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">

          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 relative z-10">

            {/* Dynamic Content Morph Container */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVertical}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {/* Badge */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10">
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                      {current.badge}
                      <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
                    </span>
                  </div>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-none">
                  {current.headline[0]} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                    {current.headline[1]}
                  </span>
                </h1>

                {/* Description */}
                <div className="space-y-4 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed font-light">
                  {current.desc.map((p, i) => (
                    <p key={i} className="text-zinc-400 font-light leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href={current.cta1Href}>
                    <HoverButton className="bg-orange-500/20 text-orange-500 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_35px_rgba(249,115,22,0.55)] group inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                      {current.cta1}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </HoverButton>
                  </a>

                  <a href={current.cta2Href}>
                    <HoverButton className="bg-white/5 text-white/70 border border-white/10 hover:border-white/20 group inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                      {current.cta2}
                    </HoverButton>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="lg:col-span-5 space-y-6 lg:mt-6">

            {/* Dynamic Stats Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedVertical}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur-xl shadow-2xl">
                  {/* Card Glow Effect */}
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/20 ring-1 ring-orange-500/30">
                        <Target className="h-6 w-6 text-orange-500" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold tracking-tight text-white">{current.statVal}</div>
                        <div className="text-sm text-zinc-400">{current.statLabel}</div>
                      </div>
                    </div>

                    {/* Progress Bar Section */}
                    <div className="space-y-3 mb-8">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-400">System Accuracy</span>
                        <span className="text-orange-400 font-medium">{current.statBar}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/50">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300 transition-all duration-1000" 
                          style={{ width: current.statBar }}
                        />
                      </div>
                    </div>

                    <div className="h-px w-full bg-white/10 mb-6" />

                    {/* Mini Stats Grid */}
                    <div className="grid grid-cols-5 gap-2 items-center text-center">
                      <StatItem value={current.stat1Val} label={current.stat1Label} />
                      <div className="w-px h-8 bg-white/10 mx-auto" />
                      <StatItem value={current.stat2Val} label={current.stat2Label} />
                      <div className="w-px h-8 bg-white/10 mx-auto" />
                      <StatItem value={current.stat3Val} label={current.stat3Label} />
                    </div>

                    {/* Tag Pills */}
                    <div className="mt-8 flex flex-wrap gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-300">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        ACTIVE ENGINE
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-300">
                        <Crown className="w-3 h-3 text-yellow-500 animate-bounce" />
                        PREMIUM
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>

            {/* Marquee Card */}
            <TiltCard className="animate-fade-in delay-500 relative overflow-hidden rounded-3xl border border-white/10 bg-black/30 py-8 backdrop-blur-xl">
              <h3 className="mb-6 px-8 text-sm font-medium text-zinc-400">Trusted by Industry Leaders</h3>

              <div
                className="relative flex overflow-hidden"
                style={{
                  maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
                }}
              >
                <div className="animate-marquee flex gap-12 whitespace-nowrap px-4">
                  {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 opacity-50 transition-all hover:opacity-100 hover:scale-105 cursor-default grayscale hover:grayscale-0"
                    >
                      <client.icon className="h-6 w-6 text-white fill-current" />
                      <span className="text-lg font-bold text-white tracking-tight">
                        {client.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>

          </div>
        </div>
      </div>
    </div>
  )
}

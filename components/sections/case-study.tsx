'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  TrendingUp, 
  ArrowRight, 
  Users, 
  Clock, 
  PhoneCall, 
  Award, 
  ChevronRight, 
  CheckCircle2, 
  XCircle, 
  Sparkles,
  Sliders,
  DollarSign,
  MessageSquare,
  Mail,
  GraduationCap
} from 'lucide-react'
import { HoverButton } from '@/components/ui/hover-button'
import { TiltCard } from '@/components/ui/tilt-card'

const BEFORE_AFTER_METRICS = [
  {
    label: 'Lead → Application Conversion',
    before: '6–8%',
    after: '19–21%',
    change: '↑ 2.6× Increase',
    desc: 'Moving from generic volume enquiries to intent-scored application pipelines.',
    color: 'from-orange-500 to-amber-500'
  },
  {
    label: 'Average Cost Per Lead (CPL)',
    before: '₹920',
    after: '₹390',
    change: '↓ 58% Reduction',
    desc: 'Hyper-targeted regional campaign structures cutting wasteful ad spend.',
    color: 'from-amber-500 to-orange-600'
  },
  {
    label: 'Counsellor Focus on High-Intent',
    before: '38%',
    after: '74%',
    change: '+36 pts Improvement',
    desc: 'Automated qualification filters separating serious aspirants from junk lists.',
    color: 'from-orange-600 to-amber-400'
  },
  {
    label: 'Instagram Engagement Rate',
    before: '0.9%',
    after: '5.8%',
    change: '↑ 6.4× Growth',
    desc: 'Reels-first campus life stories and placement success calendars driving trust.',
    color: 'from-amber-400 to-orange-500'
  }
]

const PILLARS = [
  {
    number: '01',
    title: 'Demand Generation',
    sub: 'Bringing the Right Students',
    stats: '4,200+ Leads | 7.2% Google CTR vs. 4.1% industry avg',
    bullets: [
      'Targeted search capture on high-intent query flows (e.g., "B.Tech colleges in Hyderabad", "TS EAPCET counselling").',
      'Gen-Z reels-first campaigns mapping out placement stories and campus infrastructure.',
      'Separate campaign structures for CSE, ECE, Civil, Mechanical to match dynamic student preferences.',
      'Geofenced regional push to tier-2 cities like Vijayawada, Warangal, and Karimnagar.'
    ]
  },
  {
    number: '02',
    title: 'Funnel Structuring',
    sub: 'Turning Traffic Into Trackable Prospects',
    stats: 'Junk Leads down 44% | 7.4/10 Lead Quality Score',
    bullets: [
      'Program-specific high-converting landing pages tailored around active query intent.',
      'Smart capture forms embedding qualifying gates (EAPCET rank, timeline, and budget).',
      'Real-time lead scoring prioritizing high-intent profiles for counselors.',
      'Counselor time spent on qualified leads surged from 38% to 74%.'
    ]
  },
  {
    number: '03',
    title: 'Automated Nurturing',
    sub: '5+ Months Top-of-Mind Drip Pipeline',
    stats: '72% WhatsApp Open Rate | 34% Email CTR',
    bullets: [
      'Multi-channel nurturing campaigns triggered automatically on enquiry submission.',
      'Consistent messaging mix covering scholarship options, exam schedules, and alumni success.',
      'Structured 11-touchpoint journey preventing pipeline leakage during the long decision cycle.',
      'Dramatically lowered manual calling workloads while doubling applicant interest score.'
    ]
  },
  {
    number: '04',
    title: 'Brand & Social Activation',
    sub: 'Credibility Storytelling',
    stats: '3.7x Follower Growth (3.2k → 11.8k) | 5.8% Social Engagement',
    bullets: [
      'Structured placement data visual grids and student video testimonials.',
      'Behind-the-scenes laboratory walks and fest clips creating organic campus pull.',
      'Establishment of academic credentials using research and faculty accolades.',
      'Consistent content engine outputting 40+ high-quality social posts monthly.'
    ]
  }
]

const NURTURING_TIMELINE = [
  {
    day: 'Day 1',
    title: 'Welcome & Program Info',
    channel: 'WhatsApp',
    desc: 'Instant auto-reply providing program details and a brief brochure link.',
    metrics: '94% Deliverability | 72% Open Rate',
    icon: MessageSquare
  },
  {
    day: 'Day 3',
    title: 'Placement Highlights',
    channel: 'Email',
    desc: 'Structured newsletter summarizing recent placement numbers and company logos.',
    metrics: '36% Open Rate | 8% Click Rate',
    icon: Mail
  },
  {
    day: 'Day 7',
    title: 'Campus Life Tour Video',
    channel: 'WhatsApp',
    desc: 'Short, engaging cinematic walkthrough of campus labs, hostels, and cafeteria.',
    metrics: '85% Open Rate | 42% Video View Rate',
    icon: MessageSquare
  },
  {
    day: 'Day 14',
    title: 'Application Reminder',
    channel: 'WhatsApp + Email',
    desc: 'Gentle nudge detailing upcoming admission dates and a direct online registration link.',
    metrics: 'Joint channel touchpoint',
    icon: Sparkles
  },
  {
    day: 'Day 21',
    title: 'Scholarship Alerts',
    channel: 'WhatsApp',
    desc: 'Details on merit-based and EAPCET-rank tuition fee waivers for eligible students.',
    metrics: '78% Open Rate | 24% Apply Clicks',
    icon: MessageSquare
  },
  {
    day: 'Day 35',
    title: 'EAPCET Counselling Guide',
    channel: 'Email',
    desc: 'Value-adding guide detailing how to choose options in the counselling portal.',
    metrics: '40% Open Rate | 18% Download Rate',
    icon: Mail
  },
  {
    day: 'Day 60+',
    title: 'Final Nudge & Callback',
    channel: 'Call + WhatsApp',
    desc: 'One-on-one counselor priority routing matching final intent signals.',
    metrics: 'High-intent queue priority',
    icon: PhoneCall
  }
]

export function CaseStudy() {
  const [activePillar, setActivePillar] = useState(0)
  const [nurturingIndex, setNurturingIndex] = useState(0)
  const [leadVolume, setLeadVolume] = useState(1500)

  // Formula derivations from Sreyas data (58% CPL reduction, 2.6x conversion yield boost)
  const traditionalCpl = 920
  const geodishaCpl = 390
  
  const traditionalSpend = leadVolume * traditionalCpl
  const geodishaSpend = leadVolume * geodishaCpl
  const savings = traditionalSpend - geodishaSpend

  const beforeConversion = 0.07 // 7% avg
  const afterConversion = 0.20 // 20% avg
  
  const beforeApplications = Math.round(leadVolume * beforeConversion)
  const afterApplications = Math.round(leadVolume * afterConversion)
  const netApplicationsLift = afterApplications - beforeApplications

  const CurrentDripItem = NURTURING_TIMELINE[nurturingIndex]

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden border-t border-zinc-200 dark:border-white/5 z-10">
      
      {/* Dynamic Glow halos */}
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-orange-400 bg-orange-500/10 rounded-full border border-orange-500/20 mb-4 uppercase tracking-wider">
            <Award className="w-4 h-4 text-orange-500 animate-pulse" />
            Flagship Case Study
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white leading-tight">
            Structured Admissions <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Growth Engine</span>
          </h2>
          <p className="mt-4 text-sm sm:text-lg text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            How GeoDisha architected a multi-channel demand, structuring, and conversion system for <strong>Sreyas Institute of Engineering and Technology</strong>, Hyderabad.
          </p>
        </div>

        {/* 1. Comparative Grid: Before vs After */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-6">
            <Sliders className="w-5 h-5 text-orange-500" />
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
              Validated Field Outcomes
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEFORE_AFTER_METRICS.map((metric, i) => (
              <TiltCard 
                key={i} 
                className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/30 p-6 backdrop-blur-md shadow-lg group hover:border-orange-500/30 transition-all duration-300"
              >
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${metric.color}`} />
                <div className="pl-2 space-y-4">
                  <div className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide min-h-[32px] flex items-center leading-tight">
                    {metric.label}
                  </div>
                  
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-wider text-zinc-400">Before</span>
                      <span className="text-lg font-bold text-zinc-400 line-through">{metric.before}</span>
                    </div>
                    
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] uppercase tracking-wider text-orange-400 font-bold">After</span>
                      <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-orange-500 to-amber-400 tracking-tight">
                        {metric.after}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-200/50 dark:border-white/5 flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded-full">
                      {metric.change}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                    {metric.desc}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* 2. Interactive Strategy Pillars Swapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                  The Four Pillars
                </h3>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6 font-light">
                We didn't run isolated campaigns. We structured Sreyas's entire digital presence into a unified recruitment funnel. Hover to explore each pillar:
              </p>
            </div>

            <div className="space-y-3">
              {PILLARS.map((pillar, index) => (
                <button
                  key={index}
                  onMouseEnter={() => setActivePillar(index)}
                  onClick={() => setActivePillar(index)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                    activePillar === index
                      ? 'border-orange-500/40 bg-orange-500/10 dark:bg-orange-500/5 shadow-md'
                      : 'border-zinc-200 dark:border-white/5 bg-white/40 dark:bg-black/20 hover:bg-zinc-50 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-mono font-bold px-2 py-1 rounded-lg ${
                      activePillar === index ? 'bg-orange-500 text-white' : 'bg-zinc-100 dark:bg-white/5 text-zinc-400'
                    }`}>
                      {pillar.number}
                    </span>
                    <span className={`text-sm font-bold transition-colors ${
                      activePillar === index ? 'text-zinc-900 dark:text-white' : 'text-zinc-600 dark:text-zinc-400'
                    }`}>
                      {pillar.title}
                    </span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                    activePillar === index ? 'translate-x-1 text-orange-500' : 'text-zinc-400 group-hover:translate-x-0.5'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative overflow-hidden h-full rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/30 p-6 sm:p-8 backdrop-blur-md shadow-xl flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="space-y-6"
                >
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-orange-400 uppercase">
                      {PILLARS[activePillar].sub}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                      Pillar {PILLARS[activePillar].number}: {PILLARS[activePillar].title}
                    </h4>
                    <div className="mt-2 text-xs font-semibold text-green-500 dark:text-green-400 bg-green-500/10 px-3 py-1 rounded-full inline-block">
                      {PILLARS[activePillar].stats}
                    </div>
                  </div>

                  <ul className="space-y-4">
                    {PILLARS[activePillar].bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-4 border-t border-zinc-200/50 dark:border-white/5 flex items-center justify-between text-[11px] text-zinc-400">
                <span>System Pillar Insights</span>
                <span>GeoDisha Digital Strategic Blueprint</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Touch-Interactive Nurturing Stepper Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white uppercase tracking-wider">
                  Automated Nurturing Timeline
                </h3>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
                Higher education decision cycles take 5–6 months. Rather than counselor cold calling, Sreyas implemented an automated multi-channel journey of 10+ touchpoints (WhatsApp and Email) keeping Sreyas top-of-mind.
              </p>
              
              {/* Drag/Touch Range Input Slider */}
              <div className="bg-zinc-100/50 dark:bg-white/5 p-6 rounded-2xl border border-zinc-200 dark:border-white/5 mt-6">
                <div className="flex justify-between text-xs font-mono text-zinc-500 mb-3 uppercase tracking-wider">
                  <span>Interactive Touch Timeline</span>
                  <span className="text-orange-500 font-bold">Drag Knob to Step</span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max={NURTURING_TIMELINE.length - 1}
                  step="1"
                  value={nurturingIndex}
                  onChange={(e) => setNurturingIndex(parseInt(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer bg-zinc-200 dark:bg-zinc-800 accent-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  style={{
                    background: `linear-gradient(to right, #f97316 0%, #f97316 ${(nurturingIndex / (NURTURING_TIMELINE.length - 1)) * 100}%, #e4e4e7 ${(nurturingIndex / (NURTURING_TIMELINE.length - 1)) * 100}%, #e4e4e7 100%)`
                  }}
                />
                
                <div className="flex justify-between text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mt-3 font-mono">
                  {NURTURING_TIMELINE.map((item, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setNurturingIndex(idx)}
                      className={`transition-all ${nurturingIndex === idx ? 'text-orange-500 scale-110 font-black' : 'hover:text-zinc-600'}`}
                    >
                      {item.day}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-200/50 dark:border-white/5 hidden lg:flex items-center gap-6 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>WhatsApp Open Rate: <strong>72%</strong> (vs 38% industry avg)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span>Email Drip CTR: <strong>34%</strong></span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden h-full rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/30 p-6 sm:p-8 backdrop-blur-md shadow-xl flex flex-col justify-between">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-40 w-40 rounded-full bg-orange-500/5 blur-2xl pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={nurturingIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-orange-400 bg-orange-500/10 px-3 py-1 rounded-full border border-orange-500/20">
                      {CurrentDripItem.day} Journey Touchpoint
                    </span>
                    
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-orange-500">
                      {React.createElement(CurrentDripItem.icon, { className: 'w-5 h-5' })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white leading-tight">
                      {CurrentDripItem.title}
                    </h4>
                    <span className="text-[11px] font-mono font-bold text-zinc-400 block mt-1 uppercase tracking-wider">
                      Channel: <span className="text-orange-500">{CurrentDripItem.channel}</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
                    {CurrentDripItem.desc}
                  </p>

                  <div className="p-4 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-200/50 dark:border-white/5 space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400">
                      Validated Engagement
                    </span>
                    <div className="text-xs font-semibold text-zinc-800 dark:text-white">
                      {CurrentDripItem.metrics}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 pt-4 border-t border-zinc-200/50 dark:border-white/5 text-[10px] text-zinc-500 uppercase tracking-widest font-mono text-center block">
                Click timeline indicators to quick jump
              </div>
            </div>
          </div>
        </div>

        {/* 4. Touch-Friendly Admissions ROI Calculator */}
        <div className="relative overflow-hidden rounded-[32px] border border-zinc-200 dark:border-white/10 bg-white/45 dark:bg-black/40 p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
          <div className="absolute top-0 right-0 -mr-24 -mt-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Calculator Inputs (Left) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-400">
                  <DollarSign className="w-3.5 h-3.5" />
                  Tactile Yield Simulator
                </div>
                <h3 className="text-xl sm:text-3xl font-bold text-zinc-900 dark:text-white leading-tight">
                  Simulate Your Sreyas-Scale Impact
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                  Drag the slider to adjust monthly lead generation volume. See how much spend is saved and how many applications are added based on Sreyas's exact metrics.
                </p>
              </div>

              {/* Monthly Leads Draggable Slider */}
              <div className="bg-zinc-100/50 dark:bg-white/5 p-6 rounded-2xl border border-zinc-200 dark:border-white/5 space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
                    Cycle Lead Volume
                  </span>
                  <span className="text-2xl font-black text-orange-500 tracking-tight">
                    {leadVolume.toLocaleString()} leads
                  </span>
                </div>

                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={leadVolume}
                  onChange={(e) => setLeadVolume(parseInt(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer bg-zinc-200 dark:bg-zinc-800 accent-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  style={{
                    background: `linear-gradient(to right, #f97316 0%, #f97316 ${((leadVolume - 500) / 4500) * 100}%, #e4e4e7 ${((leadVolume - 500) / 4500) * 100}%, #e4e4e7 100%)`
                  }}
                />

                <div className="flex justify-between text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
                  <span>500 Leads</span>
                  <span>2,500</span>
                  <span>5,000 Leads</span>
                </div>
              </div>
            </div>

            {/* Calculator Outputs (Right) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Output Card 1: Budget Saved */}
              <div className="p-5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-950/40 border border-zinc-200/60 dark:border-white/5 space-y-2 relative overflow-hidden group/out">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 h-16 w-16 rounded-full bg-green-500/5 blur-xl" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block leading-none">
                  Budget Saved (₹)
                </span>
                <div className="text-3xl font-black text-green-500 tracking-tight">
                  ₹{savings.toLocaleString()}
                </div>
                <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '58%' }} />
                </div>
                <p className="text-[10px] text-zinc-400 leading-tight">
                  Based on CPL reduction from ₹920 → ₹390 (-58% savings)
                </p>
              </div>

              {/* Output Card 2: Extra Applications */}
              <div className="p-5 rounded-2xl bg-zinc-50/50 dark:bg-zinc-950/40 border border-zinc-200/60 dark:border-white/5 space-y-2 relative overflow-hidden group/out">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 h-16 w-16 rounded-full bg-orange-500/5 blur-xl" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 dark:text-zinc-400 block leading-none">
                  Applications Added
                </span>
                <div className="text-3xl font-black text-orange-500 tracking-tight">
                  +{netApplicationsLift.toLocaleString()}
                </div>
                <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: '65%' }} />
                </div>
                <p className="text-[10px] text-zinc-400 leading-tight">
                  Admissions conversion scaled from 7% → 20% (+2.6x Yield)
                </p>
              </div>

              {/* Output Card 3: Traditional Ad Budget */}
              <div className="p-4 rounded-xl bg-zinc-100/30 dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-center">
                <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-500 block leading-none mb-1">
                  Old Spend (CPL ₹920)
                </span>
                <span className="text-sm font-bold text-zinc-500 dark:text-zinc-400">
                  ₹{traditionalSpend.toLocaleString()}
                </span>
              </div>

              {/* Output Card 4: GeoDisha Optimized Spend */}
              <div className="p-4 rounded-xl bg-zinc-100/30 dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-center">
                <span className="text-[9px] uppercase font-bold tracking-wider text-zinc-500 block leading-none mb-1">
                  GeoDisha Spend (CPL ₹390)
                </span>
                <span className="text-sm font-bold text-orange-500">
                  ₹{geodishaSpend.toLocaleString()}
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

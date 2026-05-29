'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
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

import type { VerticalType } from '@/lib/types'

const CLIENTS = [
  { name: 'Acme Corp', icon: Hexagon },
  { name: 'Quantum', icon: Triangle },
  { name: 'Command+Z', icon: Command },
  { name: 'Phantom', icon: Ghost },
  { name: 'Ruby', icon: Gem },
  { name: 'Chipset', icon: Cpu },
]

const AnimatedCounter = ({ value, duration = 1.6 }: { value: string; duration?: number }) => {
  const hasNumbers = /[0-9]/.test(value)
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  const numericVal = hasNumbers ? (parseInt(value.replace(/[^0-9]/g, '')) || 0) : 0
  const prefix = hasNumbers ? (value.match(/^[^0-9]*/)?.[0] || '') : value
  const suffix = hasNumbers ? (value.replace(/^[^0-9]*[0-9]+/, '') || '') : ''

  useEffect(() => {
    if (!isInView || !hasNumbers) return
    let startTimestamp: number | null = null
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * numericVal))
      if (progress < 1) window.requestAnimationFrame(step)
    }
    window.requestAnimationFrame(step)
  }, [isInView, numericVal, duration, hasNumbers])

  if (!hasNumbers) {
    return <span ref={ref}>{value}</span>
  }

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
    <span className="text-base font-bold text-zinc-900 dark:text-white sm:text-lg">
      <AnimatedCounter value={value} />
    </span>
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

import { heroContent } from '@/lib/verticals/content'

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
    <div className="relative w-full min-h-[75svh] sm:min-h-[82vh] bg-transparent text-white overflow-hidden font-sans pt-10 sm:pt-16 flex items-center">
      {/* Industry Themed Background Asset */}
      <div className="absolute inset-y-0 right-0 left-0 lg:left-auto w-full lg:w-[60%] pointer-events-none select-none z-0 overflow-hidden hidden sm:block">
        {selectedVertical === 'general' && <GeneralSVG />}
        {selectedVertical === 'education' && <EducationSVG />}
        {selectedVertical === 'film' && <FilmSVG />}
        {selectedVertical === 'rcm' && <HealthcareSVG />}
        {selectedVertical === 'fnb' && <FnBSVG />}
        {selectedVertical === 'retail' && <RetailSVG />}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 w-full pt-20 pb-4 md:pt-28 md:pb-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8 items-center">

          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 relative z-10">

            {/* Dynamic Content Morph Container */}
            <AnimatePresence>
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
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100/50 dark:bg-white/5 px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-zinc-200 dark:hover:bg-white/10">
                    <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                      {current.badge}
                      <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
                    </span>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white leading-[1.15] sm:leading-none">
                  {current.headline[0]} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                    {current.headline[1]}
                  </span>
                </h1>

                {/* Description */}
                <div className="space-y-3 sm:space-y-4 max-w-xl text-sm sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-light">
                  {current.desc.map((p, i) => (
                    <p key={i} className="text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
                  <a href={current.cta1Href}>
                    <HoverButton className="bg-orange-500 text-white border border-transparent hover:bg-orange-600 dark:bg-orange-500/20 dark:text-orange-500 dark:border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_35px_rgba(249,115,22,0.55)] group inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                      {current.cta1}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </HoverButton>
                  </a>

                  <a href={current.cta2Href}>
                    <HoverButton className="bg-zinc-100 dark:bg-white/5 text-zinc-700 dark:text-white/70 border border-zinc-200 dark:border-white/10 hover:border-zinc-200 dark:hover:border-white/20 group inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                      {current.cta2}
                    </HoverButton>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-6 lg:mt-6">

            {/* Dynamic Stats Card */}
            <AnimatePresence>
              <motion.div
                key={selectedVertical}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/30 p-5 sm:p-8 backdrop-blur-xl shadow-2xl">
                  {/* Card Glow Effect */}
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/20 ring-1 ring-orange-500/30">
                        <Target className="h-6 w-6 text-orange-500" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                          <AnimatedCounter value={current.statVal} duration={2} />
                        </div>
                        <div className="text-sm text-zinc-500 dark:text-zinc-400">{current.statLabel}</div>
                      </div>
                    </div>

                    {/* Progress Bar Section */}
                    <div className="space-y-3 mb-8">
                      <div className="flex justify-between text-sm">
                        <span className="text-zinc-500 dark:text-zinc-400">System Accuracy</span>
                        <span className="text-orange-400 font-medium">{current.statBar}</span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800/50">
                        <motion.div 
                          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300" 
                          initial={{ width: '0%' }}
                          whileInView={{ width: current.statBar }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>

                    <div className="h-px w-full bg-zinc-200 dark:bg-white/10 mb-6" />

                    {/* Mini Stats Grid - Flex row on tablet/desktop, stacked on mobile */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-6 text-center w-full">
                      <StatItem value={current.stat1Val} label={current.stat1Label} />
                      <div className="w-full sm:w-px h-px sm:h-8 bg-zinc-200 dark:bg-white/10 mx-auto flex-shrink-0" />
                      <StatItem value={current.stat2Val} label={current.stat2Label} />
                      <div className="w-full sm:w-px h-px sm:h-8 bg-zinc-200 dark:bg-white/10 mx-auto flex-shrink-0" />
                      <StatItem value={current.stat3Val} label={current.stat3Label} />
                    </div>

                    {/* Tag Pills */}
                    <div className="mt-8 flex flex-wrap gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-600 dark:text-zinc-300">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        ACTIVE ENGINE
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-600 dark:text-zinc-300">
                        <Crown className="w-2.5 h-2.5 text-yellow-500 animate-bounce" />
                        PREMIUM
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

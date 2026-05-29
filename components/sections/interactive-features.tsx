'use client'

import React, { useState, useEffect, ReactNode } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Calendar, LucideIcon, MapIcon, Eye, Target, Zap, PhoneCall, Shield, Users, Sparkles, Award, Terminal, DollarSign, TrendingUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { VerticalType } from '@/lib/types'
import { interactiveFeaturesContent } from '@/lib/verticals/content'
import { RevealSection } from '@/components/animations/reveal-section'

interface InteractiveFeaturesProps {
  vertical?: VerticalType
}

export function InteractiveFeatures({ vertical = 'general' }: InteractiveFeaturesProps) {
  const current = interactiveFeaturesContent[vertical]
  const [spend, setSpend] = useState(250000)

  const getSimulatorMetrics = (spendVal: number, verticalVal: VerticalType) => {
    switch (verticalVal) {
      case 'education':
        return {
          metric1: { label: 'Admissions Sourced', val: Math.floor(spendVal / 450).toLocaleString(), icon: Users },
          metric2: { label: 'Counselling Intent', val: `${Math.min(99, 88 + Math.floor(spendVal / 120000))}%`, icon: Target },
          metric3: { label: 'Est. Enrollment Value', val: `₹${Math.floor(spendVal * 5.2).toLocaleString()}`, icon: DollarSign },
          metric4: { label: 'Sourced ROI Boost', val: `${(5.2 + (spendVal / 400000)).toFixed(1)}x`, icon: TrendingUp }
        }
      case 'film':
        return {
          metric1: { label: 'Audience Reach Sourced', val: Math.floor(spendVal * 12.5).toLocaleString(), icon: Users },
          metric2: { label: 'Sentiment Index', val: `${Math.min(99, 82 + Math.floor(spendVal / 90000))}%`, icon: Target },
          metric3: { label: 'Est. Box Office Value', val: `₹${Math.floor(spendVal * 6.4).toLocaleString()}`, icon: DollarSign },
          metric4: { label: 'Sourced ROI Lift', val: `${(6.4 + (spendVal / 300000)).toFixed(1)}x`, icon: TrendingUp }
        }
      case 'rcm':
        return {
          metric1: { label: 'Practitioners Captured', val: Math.floor(spendVal / 1400).toLocaleString(), icon: Users },
          metric2: { label: 'Practice Intent Score', val: `${Math.min(99, 90 + Math.floor(spendVal / 150000))}%`, icon: Target },
          metric3: { label: 'Est. Collections Value', val: `₹${Math.floor(spendVal * 4.2).toLocaleString()}`, icon: DollarSign },
          metric4: { label: 'Sales Efficiency Lift', val: `${(4.2 + (spendVal / 500000)).toFixed(1)}x`, icon: TrendingUp }
        }
      case 'fnb':
        return {
          metric1: { label: 'Nearby diners sourced', val: Math.floor(spendVal / 85).toLocaleString(), icon: Users },
          metric2: { label: 'Menu Repeat Rate', val: `${Math.min(99, 74 + Math.floor(spendVal / 100000))}%`, icon: Target },
          metric3: { label: 'Est. Food Sales Value', val: `₹${Math.floor(spendVal * 5.8).toLocaleString()}`, icon: DollarSign },
          metric4: { label: 'GBP Discovery Lift', val: `${(5.8 + (spendVal / 350000)).toFixed(1)}x`, icon: TrendingUp }
        }
      case 'retail':
        return {
          metric1: { label: 'Transactions sourced', val: Math.floor(spendVal / 210).toLocaleString(), icon: Users },
          metric2: { label: 'Store Footfall Intent', val: `${Math.min(99, 80 + Math.floor(spendVal / 110000))}%`, icon: Target },
          metric3: { label: 'Est. Gross Margin Value', val: `₹${Math.floor(spendVal * 7.1).toLocaleString()}`, icon: DollarSign },
          metric4: { label: 'Omnichannel ROAS Lift', val: `${(7.1 + (spendVal / 200000)).toFixed(1)}x`, icon: TrendingUp }
        }
      case 'general':
      default:
        return {
          metric1: { label: 'Account Leads Sourced', val: Math.floor(spendVal / 650).toLocaleString(), icon: Users },
          metric2: { label: 'Decision Maker Intent', val: `${Math.min(99, 85 + Math.floor(spendVal / 100000))}%`, icon: Target },
          metric3: { label: 'Est. Account Pipeline', val: `₹${Math.floor(spendVal * 4.8).toLocaleString()}`, icon: DollarSign },
          metric4: { label: 'Sourced ROI Lift', val: `${(4.8 + (spendVal / 250000)).toFixed(1)}x`, icon: TrendingUp }
        }
    }
  }

  const simMetrics = getSimulatorMetrics(spend, vertical)

  // Dynamic tags for the geofenced map based on vertical
  const mapTags: Record<VerticalType, string[]> = {
    general: ["Enterprise HQ", "High-Intent IP", "CRM Sync Match"],
    education: ["Campus Geofence", "Verified Applicant", "Counselor Direct"],
    film: ["Theatre Hotspot", "Active Pre-booker", "Creator Influencer"],
    rcm: ["Practice Location", "RCM Lead Verified", "Billing Outbound"],
    fnb: ["3-Mile Dining Hub", "Dine-in Pre-order", "Loyalty Member"],
    retail: ["Omnichannel Visit", "Local Store Ping", "Ad-Trigger Match"]
  }

  const activeTags = mapTags[vertical]

  // Dynamic real-time logs simulating actual server pings
  const [logs, setLogs] = useState<string[]>([
    "System initialized.",
    "Awaiting geofence entry..."
  ])

  useEffect(() => {
    const logsPool = [
      `[PING] Anonymous user in ${activeTags[0]} detected`,
      `[AUDIT] Match score: 98% Intent Index`,
      `[CRM] Synchronized CRM lead ID #4092`,
      `[ROUTED] Direct counselor channel established`,
      `[TRIGGER] Dynamic geofence match in ${activeTags[1] || 'Hub'}`,
      `[MATCH] Real-time attribution synced`
    ]

    const interval = setInterval(() => {
      const randomLog = logsPool[Math.floor(Math.random() * logsPool.length)]
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      setLogs((prev) => [`[${timestamp}] ${randomLog}`, ...prev.slice(0, 3)])
    }, 4500)

    return () => clearInterval(interval)
  }, [activeTags])

  return (
    <section className="relative py-14 sm:py-24 bg-transparent border-t border-white/5 overflow-hidden z-10 font-sans">
      
      {/* Dynamic visual aura background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl">
        
        {/* Section Header */}
        <RevealSection>
          <div className="mb-20 text-center">
            <span className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3 inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20">
              Live Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight mb-4 leading-tight">
              Intelligence in Action
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base font-light">
              Explore the live behavioral metrics and interactive event models mapping directly to your bottom line.
            </p>
          </div>
        </RevealSection>

        <div className="mx-auto grid gap-8 lg:grid-cols-2">
          
          {/* Card 1: Re-engineered Professional District Geofencing Map Dashboard */}
          <FeatureCard className="backdrop-blur-xl overflow-hidden rounded-2xl flex flex-col justify-between min-h-[420px] md:min-h-[520px]">
            <CardHeader className="pb-3 z-10">
              <CardHeading
                icon={MapIcon}
                title={current.card1.title}
                description={current.card1.desc}
              />
            </CardHeader>

            {/* Real-time Circular Sweeping Radar Scope Dashboard */}
            <div className="relative flex-1 min-h-[280px] md:min-h-[340px] flex flex-col justify-between p-4 sm:p-6 select-none overflow-hidden bg-zinc-50/50 dark:bg-black/50 border-t border-zinc-200 dark:border-white/5">
              
              {/* Map grid lines overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
              
              {/* Concentric Radar Grid Circles and Crosshairs */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="relative w-[280px] h-[280px] flex items-center justify-center">
                  {/* Grid concentric rings */}
                  <div className="absolute w-[280px] h-[280px] rounded-full border border-orange-500/10 border-dashed" />
                  <div className="absolute w-[200px] h-[200px] rounded-full border border-orange-500/15" />
                  <div className="absolute w-[120px] h-[120px] rounded-full border border-orange-500/20 border-dashed" />
                  <div className="absolute w-[40px] h-[40px] rounded-full border border-orange-500/30" />
                  
                  {/* Axis Crosshairs */}
                  <div className="absolute top-0 bottom-0 w-px bg-orange-500/10" />
                  <div className="absolute left-0 right-0 h-px bg-orange-500/10" />
                  
                  {/* Shaded Active Geofence Area Polygon on the radar */}
                  <svg className="absolute w-full h-full" viewBox="0 0 280 280">
                    <polygon 
                      points="60,90 190,70 220,180 110,210" 
                      fill="rgba(249,115,22,0.04)" 
                      stroke="rgba(249,115,22,0.3)" 
                      strokeWidth="1.5" 
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
              </div>

              {/* Conic Gradient Radar Sweeping Beam */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-60">
                <div className="w-[280px] h-[280px] rounded-full bg-[conic-gradient(from_0deg,rgba(249,115,22,0.25)_0deg,transparent_120deg)] animate-[spin_5s_linear_infinite]" />
              </div>

              {/* District Zone Labels & Live Telemetry Coordinates */}
              <div className="absolute top-4 left-4 flex flex-col gap-0.5">
                <div className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">SYS_STATUS: ACTIVE</div>
                <div className="text-[8px] font-mono text-zinc-600">RANGE_LIMIT: 5.0 KM</div>
              </div>
              <div className="absolute top-4 right-4 flex flex-col items-end gap-0.5">
                <div className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">LAT: 37.7749</div>
                <div className="text-[8px] font-mono text-zinc-600">LNG: -122.4194</div>
              </div>

              {/* Dynamic Target Blips in Geofenced Area */}
              <div className="relative w-full h-[220px] flex items-center justify-center">
                
                {/* Target A: Enterprise HQ / Tag 0 */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-1/4 left-[60%] flex flex-col items-start gap-1 z-10"
                >
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-md border border-orange-500/30 bg-black/90 shadow-[0_4px_12px_rgba(0,0,0,0.8)] backdrop-blur-md animate-[pulse_3s_infinite]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-orange-400 font-mono font-bold tracking-wider leading-none">{activeTags[0]}</span>
                      <span className="text-[7px] text-zinc-500 font-mono leading-none mt-0.5">MATCH: 98% SCORE</span>
                    </div>
                  </div>
                </motion.div>

                {/* Target B: High-Intent IP / Tag 1 */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-1/4 left-1/4 flex flex-col items-start gap-1 z-10"
                >
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-md border border-emerald-500/30 bg-black/90 shadow-[0_4px_12px_rgba(0,0,0,0.8)] backdrop-blur-md animate-[pulse_2.5s_infinite]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[9px] text-emerald-400 font-mono font-bold tracking-wider leading-none">{activeTags[1]}</span>
                      <span className="text-[7px] text-zinc-500 font-mono leading-none mt-0.5">ROUTE: CRM_SYNC</span>
                    </div>
                  </div>
                </motion.div>

                {/* Target C: CRM Sync Match / Tag 2 */}
                {activeTags[2] && (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute top-1/3 left-[15%] flex flex-col items-start gap-1 z-10"
                  >
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-md border border-blue-500/30 bg-black/90 shadow-[0_4px_12px_rgba(0,0,0,0.8)] backdrop-blur-md animate-[pulse_3.5s_infinite]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-blue-400 font-mono font-bold tracking-wider leading-none">{activeTags[2]}</span>
                        <span className="text-[7px] text-zinc-500 font-mono leading-none mt-0.5">STATUS: CAPTURED</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Central server hub node (Center of the radar) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/40 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                    <MapIcon className="w-5 h-5 text-orange-400" />
                  </div>
                  <span className="text-[8px] font-mono text-zinc-600 dark:text-zinc-400 mt-1.5 uppercase tracking-widest bg-zinc-100 dark:bg-black/75 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-white/5">MAP_SERVER</span>
                </div>
              </div>

              {/* Active geofence logs box - completely deletes AI scifi look */}
              <div className="relative z-10 mt-auto bg-zinc-100/80 dark:bg-black/80 border border-zinc-200 dark:border-white/5 rounded-xl p-3 shadow-inner">
                <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/5 pb-1.5 mb-2">
                  <Terminal className="w-3.5 h-3.5 text-orange-500" />
                  <span className="text-[9px] font-mono font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">Attribution Stream Console</span>
                </div>
                <div className="space-y-1">
                  {logs.map((log, index) => (
                    <div 
                      key={index} 
                      className={cn(
                        "text-[10px] font-mono leading-none tracking-tight",
                        index === 0 ? "text-orange-400 font-bold" : "text-zinc-500"
                      )}
                    >
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FeatureCard>

          {/* Card 2: Visual Attribution Timeline Sequencer Widget */}
          <FeatureCard className="backdrop-blur-xl overflow-hidden rounded-2xl flex flex-col justify-between min-h-[420px] md:min-h-[520px]">
            <CardHeader className="pb-3 z-10">
              <CardHeading
                icon={Calendar}
                title={current.card2.title}
                description={current.card2.desc}
              />
            </CardHeader>

            {/* Sequence flow track */}
            <div className="relative flex-1 min-h-[260px] md:min-h-[300px] flex flex-col justify-center px-5 sm:px-8 py-5 sm:py-6 select-none border-t border-zinc-200 dark:border-white/5">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] [background-size:24px_24px]" />
              
              <div className="relative flex flex-col gap-6 z-10">
                {/* Connecting track line */}
                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-orange-500/80 via-amber-500/40 to-white/10" />

                {[
                  { step: "01", name: "Anonymous Capture", desc: "User triggers geofenced cohort", icon: Eye, status: "QUALIFIED" },
                  { step: "02", name: "Behavioral Audit", desc: "Telemetry verifies intent index", icon: Target, status: "ENGAGED" },
                  { step: "03", name: "Outbound Trigger", desc: "Instant CRM and route spike", icon: Zap, status: "ROUTED" },
                  { step: "04", name: "Sales Conversion", desc: "Consult discovery sync success", icon: PhoneCall, status: "CLOSED-LOOP" }
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="flex items-start gap-4 relative"
                  >
                    {/* Ring anchor */}
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-50 dark:bg-[#0f0f18] border border-zinc-200 dark:border-orange-500/20 shadow-inner z-10 flex-none group-hover:border-orange-500/50 transition-colors">
                      <item.icon className="w-5 h-5 text-orange-400" />
                      {index < 3 && (
                        <span className="absolute bottom-[-10px] w-2 h-2 rounded-full bg-orange-500/60 animate-bounce" style={{ animationDelay: `${index * 0.4}s` }} />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-zinc-500">{item.step} · {item.name}</span>
                        <span className={cn(
                          "text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border leading-none tracking-widest",
                          index === 3 
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                            : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                        )}>
                          {item.status}
                        </span>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400 text-xs mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FeatureCard>

          {/* Card 3: Premium Dynamic Venn Cohort Intelligence Widget */}
          <FeatureCard className="p-8 lg:col-span-2 backdrop-blur-xl rounded-2xl flex flex-col justify-between gap-8 min-h-[380px]">
            <AnimatePresence>
              <motion.p 
                key={vertical}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-3xl text-balance text-center text-xl sm:text-2xl font-semibold text-zinc-900 dark:text-white tracking-wide leading-relaxed"
              >
                {current.card3.desc}
              </motion.p>
            </AnimatePresence>

            {/* Overlapping glowing indicator rings replaced by Telemetry Micro-Widgets */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center py-6 border-t border-zinc-200 dark:border-white/5 w-full">
              <TelemetryWidget
                type="intent"
                label="Attributed Intent"
                icon={Users}
                value="94.2%"
                subText="INTENT SCORE"
              />

              <TelemetryWidget
                type="sync"
                label="Campaign Sync"
                icon={Sparkles}
                value="ACTIVE"
                subText="12ms OUTBOUND"
              />

              <TelemetryWidget
                type="match"
                label="Conversion Match"
                icon={Award}
                value="98.7%"
                subText="COHORT INDEX"
              />

              <TelemetryWidget
                type="loop"
                label="Closed Loop"
                icon={Shield}
                value="SECURE"
                subText="VERIFIED PING"
              />
            </div>
          </FeatureCard>

          {/* Card 4: Full-Width Draggable Spend & Growth ROI Simulator */}
          <FeatureCard className="p-6 sm:p-8 lg:col-span-2 backdrop-blur-xl rounded-2xl flex flex-col justify-between gap-6 relative border border-orange-500/20 bg-orange-500/5">
            <div>
              <span className="text-orange-400 flex items-center gap-2 text-xs font-mono tracking-widest uppercase mb-2">
                <Sparkles className="size-4 animate-pulse text-orange-500" />
                Growth Spend & ROI Simulator
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white tracking-wide leading-snug">
                Simulate Your Growth Architecture
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-light mt-1">
                Drag the slider to adjust your monthly growth budget and watch predicted leads, pipeline value, and intent scores scale dynamically based on our verified B2B funnel variables.
              </p>
            </div>

            {/* Slider Widget */}
            <div className="space-y-4 my-4 p-5 sm:p-6 rounded-xl bg-zinc-100/50 dark:bg-black/30 border border-zinc-200/80 dark:border-white/5">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mb-2">
                <span className="text-[10px] sm:text-[11px] font-mono text-zinc-500 uppercase tracking-widest">Monthly Growth Spend</span>
                <span className="text-xl sm:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
                  ₹{spend.toLocaleString()}
                </span>
              </div>

              <div className="relative flex items-center w-full">
                <input
                  type="range"
                  min="50000"
                  max="1000000"
                  step="25000"
                  value={spend}
                  onChange={(e) => setSpend(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none bg-zinc-300 dark:bg-zinc-800 outline-none cursor-pointer accent-orange-500 transition-colors focus:accent-orange-600"
                  style={{
                    background: `linear-gradient(to right, #f97316 0%, #f97316 ${((spend - 50000) / 950000) * 100}%, rgb(39, 39, 42) ${((spend - 50000) / 950000) * 100}%, rgb(39, 39, 42) 100%)`
                  }}
                />
              </div>

              <div className="flex justify-between text-[8px] font-mono text-zinc-500 pt-1">
                <span>MIN: ₹50K</span>
                <span>MID: ₹500K</span>
                <span>MAX: ₹10L</span>
              </div>
            </div>

            {/* Simulated Live Outputs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center py-4 border-t border-zinc-200 dark:border-white/5 w-full">
              {[
                simMetrics.metric1,
                simMetrics.metric2,
                simMetrics.metric3,
                simMetrics.metric4,
              ].map((metric, i) => (
                <div key={i} className="flex flex-col items-center justify-center text-center p-3.5 rounded-xl border border-zinc-200 dark:border-white/5 bg-white/40 dark:bg-zinc-900/40 w-full group/metric hover:border-orange-500/20 transition-all">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-2 group-hover/metric:scale-110 transition-transform">
                    <metric.icon className="w-4 h-4 text-orange-400" />
                  </div>
                  <span className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white leading-none">
                    {metric.val}
                  </span>
                  <span className="text-[8px] sm:text-[9px] uppercase tracking-wider text-zinc-500 font-medium mt-1.5 leading-snug">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  )
}

interface FeatureCardProps {
  children: ReactNode
  className?: string
}

const FeatureCard = ({ children, className }: FeatureCardProps) => (
  <Card className={cn('group relative rounded-2xl border border-zinc-200 dark:border-white/5 bg-white/40 dark:bg-zinc-950/40 shadow-2xl hover:border-orange-500/20 transition-all duration-500 shadow-zinc-950/50', className)}>
    <CardDecorator />
    {children}
  </Card>
)

const CardDecorator = () => (
  <>
    <span className="border-orange-500 absolute -left-px -top-px block size-4 border-l-2 border-t-2 rounded-tl-[16px] opacity-70 group-hover:opacity-100 transition-opacity"></span>
    <span className="border-orange-500 absolute -right-px -top-px block size-4 border-r-2 border-t-2 rounded-tr-[16px] opacity-70 group-hover:opacity-100 transition-opacity"></span>
    <span className="border-orange-500 absolute -bottom-px -left-px block size-4 border-b-2 border-l-2 rounded-bl-[16px] opacity-70 group-hover:opacity-100 transition-opacity"></span>
    <span className="border-orange-500 absolute -bottom-px -right-px block size-4 border-b-2 border-r-2 rounded-br-[16px] opacity-70 group-hover:opacity-100 transition-opacity"></span>
  </>
)

interface CardHeadingProps {
  icon: LucideIcon
  title: string
  description: string
}

const CardHeading = ({ icon: Icon, title, description }: CardHeadingProps) => (
  <div className="p-6">
    <span className="text-orange-400 flex items-center gap-2 text-xs font-mono tracking-widest uppercase">
      <Icon className="size-4 animate-pulse text-orange-500" />
      {title}
    </span>
    <p className="mt-4 text-lg sm:text-xl font-bold text-zinc-900 dark:text-white tracking-wide leading-snug">{description}</p>
  </div>
)

interface TelemetryWidgetProps {
  type: 'intent' | 'sync' | 'match' | 'loop'
  label: string
  icon: LucideIcon
  value: string
  subText: string
}

const TelemetryWidget = ({ type, label, icon: Icon, value, subText }: TelemetryWidgetProps) => {
  return (
    <div className="flex flex-col items-center gap-3 group/widget w-full max-w-[150px] cursor-pointer">
      <div className="bg-gradient-to-b from-zinc-200 to-transparent dark:from-white/10 dark:to-transparent p-px rounded-2xl w-full flex justify-center group-hover/widget:scale-105 transition-all duration-300">
        <div className="bg-gradient-to-b from-zinc-50/90 to-zinc-100 dark:from-zinc-900/90 dark:to-black relative flex flex-col items-center justify-center w-full aspect-square rounded-[15px] p-4 shadow-2xl overflow-hidden">
          
          {/* Inner Widget Visuals */}
          {type === 'intent' && (
            <div className="relative w-16 h-16 flex items-center justify-center mb-1">
              <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle className="text-zinc-900/10 dark:text-white/5" stroke="currentColor" strokeWidth="2.5" fill="none" cx="18" cy="18" r="15" />
                <circle className="text-orange-500" stroke="currentColor" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round" fill="none" cx="18" cy="18" r="15" />
              </svg>
              <div className="flex flex-col items-center justify-center z-10">
                <Icon className="w-3.5 h-3.5 text-orange-400 animate-pulse mb-0.5" />
                <span className="text-[11px] font-bold text-zinc-900 dark:text-white font-mono leading-none">{value}</span>
              </div>
            </div>
          )}

          {type === 'sync' && (
            <div className="w-16 h-16 flex items-end justify-center gap-1 pb-2.5 mb-1 relative">
              <Icon className="w-3.5 h-3.5 text-orange-400 absolute top-1 right-1 opacity-45" />
              <div className="w-1.5 h-6 bg-orange-500/80 rounded-full animate-[pulse_1s_infinite_alternate]" />
              <div className="w-1.5 h-11 bg-amber-500 rounded-full animate-[pulse_1.2s_infinite_alternate]" style={{ animationDelay: '0.2s' }} />
              <div className="w-1.5 h-4 bg-orange-400 rounded-full animate-[pulse_0.8s_infinite_alternate]" style={{ animationDelay: '0.4s' }} />
              <div className="w-1.5 h-8 bg-amber-600 rounded-full animate-[pulse_1.1s_infinite_alternate]" style={{ animationDelay: '0.1s' }} />
            </div>
          )}

          {type === 'match' && (
            <div className="relative w-16 h-16 flex items-center justify-center mb-1 border border-zinc-200 dark:border-white/5 rounded-xl bg-zinc-100 dark:bg-white/5 overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.05)_1px,transparent_1px)] bg-[size:8px_8px]" />
              <div className="absolute w-8 h-8 rounded-full border border-dashed border-orange-500/40 animate-ping" />
              <div className="absolute w-5 h-5 rounded-full border border-orange-500/60 flex items-center justify-center">
                <Icon className="w-3 h-3 text-orange-400" />
              </div>
            </div>
          )}

          {type === 'loop' && (
            <div className="relative w-16 h-16 flex items-center justify-center mb-1">
              <div className="absolute inset-0 rounded-full border border-dashed border-orange-500/30 animate-[spin_10s_linear_infinite]" />
              <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center z-10">
                <Icon className="w-5 h-5 text-orange-400" />
              </div>
            </div>
          )}

          {/* Metric Label */}
          <span className="text-[10px] font-mono font-bold tracking-wider text-zinc-900 dark:text-white mt-1 leading-none">{type === 'sync' ? value : subText}</span>
          <span className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none">{type === 'sync' ? subText : label}</span>
        </div>
      </div>
      <span className="text-zinc-600 dark:text-zinc-400 text-xs tracking-wider font-mono text-center group-hover/widget:text-orange-400 transition-colors">{label}</span>
    </div>
  )
}

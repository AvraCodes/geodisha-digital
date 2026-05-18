'use client'

import React, { ReactNode } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Calendar, LucideIcon, MapIcon, Eye, Target, Zap, PhoneCall, Shield, Users, Sparkles, Award } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { VerticalType } from '@/lib/types'
import { interactiveFeaturesContent } from '@/lib/verticals/content'
import { RevealSection } from '@/components/animations/reveal-section'

interface InteractiveFeaturesProps {
  vertical?: VerticalType
}

export function InteractiveFeatures({ vertical = 'general' }: InteractiveFeaturesProps) {
  const current = interactiveFeaturesContent[vertical]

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

  return (
    <section className="relative py-24 bg-transparent border-t border-white/5 overflow-hidden z-10 font-sans">
      
      {/* Dynamic visual aura background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl">
        
        {/* Section Header */}
        <RevealSection>
          <div className="mb-20 text-center">
            <span className="text-orange-400 font-mono text-xs tracking-widest uppercase mb-3 inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20">
              Live Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
              Intelligence in Action
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base font-light">
              Explore the live behavioral metrics and interactive event models mapping directly to your bottom line.
            </p>
          </div>
        </RevealSection>

        <div className="mx-auto grid gap-8 lg:grid-cols-2">
          
          {/* Card 1: Interactive Geofenced Radar Map Widget */}
          <FeatureCard className="bg-zinc-950/40 border-white/5 backdrop-blur-xl overflow-hidden rounded-2xl flex flex-col justify-between min-h-[500px]">
            <CardHeader className="pb-3 z-10">
              <CardHeading
                icon={MapIcon}
                title={current.card1.title}
                description={current.card1.desc}
              />
            </CardHeader>

            {/* Radar Geofence Widget */}
            <div className="relative flex-1 min-h-[300px] flex items-center justify-center p-6 select-none overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:20px_20px]" />
              
              {/* Radar circles */}
              <div className="absolute w-[240px] h-[240px] rounded-full border border-orange-500/10 flex items-center justify-center">
                <div className="absolute w-[160px] h-[160px] rounded-full border border-orange-500/15 flex items-center justify-center">
                  <div className="absolute w-[80px] h-[80px] rounded-full border border-orange-500/20" />
                </div>
              </div>

              {/* Glowing radar sweep */}
              <div className="absolute w-[280px] h-[280px] bg-gradient-to-tr from-transparent via-orange-500/10 to-transparent rounded-full animate-[spin_6s_linear_infinite]" />

              {/* Pulsing center anchor */}
              <div className="absolute flex items-center justify-center z-10">
                <span className="absolute w-6 h-6 rounded-full bg-orange-500/20 animate-ping" />
                <span className="w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-white shadow-[0_0_15px_rgba(249,115,22,0.8)]" />
              </div>

              {/* Dynamic location pins floating around radar */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-1/4 flex flex-col items-center gap-1.5"
              >
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/80 border border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.2)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  <span className="text-[10px] text-white/90 font-mono tracking-wider">{activeTags[0]}</span>
                </div>
                <div className="w-px h-6 bg-gradient-to-b from-orange-500/40 to-transparent" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-1/4 right-[15%] flex flex-col items-center gap-1.5"
              >
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/80 border border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.2)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  <span className="text-[10px] text-white/90 font-mono tracking-wider">{activeTags[1]}</span>
                </div>
                <div className="w-px h-6 bg-gradient-to-b from-orange-500/40 to-transparent" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-1/3 right-1/4 flex flex-col items-center gap-1.5"
              >
                <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/80 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] text-white/90 font-mono tracking-wider">{activeTags[2]}</span>
                </div>
                <div className="w-px h-6 bg-gradient-to-b from-emerald-500/40 to-transparent" />
              </motion.div>
            </div>
          </FeatureCard>

          {/* Card 2: Visual Attribution Timeline Sequencer Widget */}
          <FeatureCard className="bg-zinc-950/40 border-white/5 backdrop-blur-xl overflow-hidden rounded-2xl flex flex-col justify-between min-h-[500px]">
            <CardHeader className="pb-3 z-10">
              <CardHeading
                icon={Calendar}
                title={current.card2.title}
                description={current.card2.desc}
              />
            </CardHeader>

            {/* Sequence flow track */}
            <div className="relative flex-1 min-h-[300px] flex flex-col justify-center px-8 py-6 select-none">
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
                    <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-[#0f0f18] border border-orange-500/20 shadow-inner z-10 flex-none group-hover:border-orange-500/50 transition-colors">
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
                      <p className="text-zinc-400 text-xs mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FeatureCard>

          {/* Card 3: Premium Dynamic Venn Cohort Intelligence Widget */}
          <FeatureCard className="p-8 lg:col-span-2 bg-zinc-950/40 border-white/5 backdrop-blur-xl rounded-2xl flex flex-col justify-between gap-8 min-h-[380px]">
            <AnimatePresence mode="wait">
              <motion.p 
                key={vertical}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-3xl text-balance text-center text-xl sm:text-2xl font-semibold text-white tracking-wide leading-relaxed"
              >
                {current.card3.desc}
              </motion.p>
            </AnimatePresence>

            {/* Overlapping glowing indicator rings replaced by Telemetry Micro-Widgets */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center py-6 border-t border-white/5 w-full">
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
  <Card className={cn('group relative rounded-2xl border border-white/5 bg-zinc-950/40 shadow-2xl hover:border-orange-500/20 transition-all duration-500 shadow-zinc-950/50', className)}>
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
    <p className="mt-4 text-lg sm:text-xl font-bold text-white tracking-wide leading-snug">{description}</p>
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
      <div className="bg-gradient-to-b from-white/10 to-transparent p-px rounded-2xl w-full flex justify-center group-hover/widget:scale-105 transition-all duration-300">
        <div className="bg-gradient-to-b from-zinc-900/90 to-black relative flex flex-col items-center justify-center w-full aspect-square rounded-[15px] p-4 shadow-2xl overflow-hidden">
          
          {/* Inner Widget Visuals */}
          {type === 'intent' && (
            <div className="relative w-16 h-16 flex items-center justify-center mb-1">
              <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle className="text-white/5" stroke="currentColor" strokeWidth="2.5" fill="none" cx="18" cy="18" r="15" />
                <circle className="text-orange-500" stroke="currentColor" strokeWidth="2.5" strokeDasharray="100" strokeDashoffset="25" strokeLinecap="round" fill="none" cx="18" cy="18" r="15" />
              </svg>
              <div className="flex flex-col items-center justify-center z-10">
                <Icon className="w-3.5 h-3.5 text-orange-400 animate-pulse mb-0.5" />
                <span className="text-[11px] font-bold text-white font-mono leading-none">{value}</span>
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
            <div className="relative w-16 h-16 flex items-center justify-center mb-1 border border-white/5 rounded-xl bg-white/5 overflow-hidden">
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
          <span className="text-[10px] font-mono font-bold tracking-wider text-white mt-1 leading-none">{type === 'sync' ? value : subText}</span>
          <span className="text-[8px] font-mono text-zinc-500 mt-0.5 leading-none">{type === 'sync' ? subText : label}</span>
        </div>
      </div>
      <span className="text-zinc-400 text-xs tracking-wider font-mono text-center group-hover/widget:text-orange-400 transition-colors">{label}</span>
    </div>
  )
}

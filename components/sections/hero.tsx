'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Play,
  Target,
  Crown,
  Star,
  Hexagon,
  Triangle,
  Command,
  Ghost,
  Gem,
  Cpu
} from 'lucide-react'
import { HoverButton } from '@/components/ui/hover-button'
import { TiltCard } from '@/components/ui/tilt-card'
import { TextEffect } from '@/components/ui/text-effect'

// --- MOCK BRANDS ---
const CLIENTS = [
  { name: 'Acme Corp', icon: Hexagon },
  { name: 'Quantum', icon: Triangle },
  { name: 'Command+Z', icon: Command },
  { name: 'Phantom', icon: Ghost },
  { name: 'Ruby', icon: Gem },
  { name: 'Chipset', icon: Cpu },
]

// --- SUB-COMPONENTS ---
const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
    <span className="text-base font-bold text-white sm:text-lg">{value}</span>
    <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-medium sm:text-[10px] text-balance text-center">
      {label}
    </span>
  </div>
)

// --- MAIN COMPONENT ---
export function Hero() {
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

      {/* Background Image with Gradient Mask & Red Hue Shift (Positioned to cut off left lantern) */}
      <div
        className="absolute inset-0 z-0 bg-[url(https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a72ca2f3-9dd1-4fe4-84ba-fe86468a5237_3840w.webp?w=800&q=80)] opacity-25 pointer-events-none"
        style={{
          backgroundPosition: '85% center',
          backgroundSize: '145%',
          backgroundRepeat: 'no-repeat',
          maskImage: 'linear-gradient(180deg, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent, black 15%, black 85%, transparent)',
          filter: 'hue-rotate(320deg) saturate(1.6) contrast(1.1)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 w-full pt-20 pb-12 sm:px-8 md:pt-24 md:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">

          {/* --- LEFT COLUMN --- */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">

            {/* Badge */}
            <div className="animate-fade-in delay-100">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10">
                <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                  ANALYTICS-DRIVEN DIGITAL STRATEGY
                  <Star className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
                </span>
              </div>
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tighter leading-[0.95]"
              style={{
                maskImage: 'linear-gradient(180deg, black 0%, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 85%, transparent 100%)'
              }}
            >
              <TextEffect per="word" preset="blur" delay={0.15} className="block text-white">
                Predictable Growth
              </TextEffect>
              <TextEffect 
                per="word" 
                preset="blur" 
                delay={0.45} 
                className="block"
                segmentWrapperClassName="bg-gradient-to-br from-white via-white to-orange-400 bg-clip-text text-transparent"
              >
                Built on intelligence.
              </TextEffect>
            </h1>

            {/* Description */}
            <div className="space-y-4 max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed font-light">
              <TextEffect per="word" preset="slide" delay={0.65} className="text-zinc-400 block font-light leading-relaxed">
                Most organizations don’t struggle with marketing — they struggle with predictability.
              </TextEffect>
              <TextEffect per="word" preset="slide" delay={0.85} className="text-zinc-400 block font-light leading-relaxed">
                GeoDisha Digital builds analytics-backed branding, positioning, and demand systems that transform visibility into credibility and attention into measurable business outcomes.
              </TextEffect>
              <TextEffect per="word" preset="slide" delay={1.05} className="text-sm text-zinc-500 block font-light leading-relaxed">
                We don’t run disconnected campaigns. We engineer intelligent growth systems designed to scale consistently.
              </TextEffect>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in delay-400 flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#intelligence-model">
                <HoverButton className="bg-orange-500/20 text-orange-500 border border-orange-500/50 shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_35px_rgba(249,115,22,0.55)] group inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                  See How It Works
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </HoverButton>
              </a>

              <a href="#approach">
                <HoverButton className="bg-white/5 text-white/70 border border-white/10 hover:border-white/20 group inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                  Explore Our Approach
                </HoverButton>
              </a>
            </div>
          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="lg:col-span-5 space-y-6 lg:mt-6">

            {/* Stats Card */}
            <TiltCard className="animate-fade-in delay-500 relative overflow-hidden rounded-3xl border border-white/10 bg-black/30 p-8 backdrop-blur-xl shadow-2xl">
              {/* Card Glow Effect */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/20 ring-1 ring-orange-500/30">
                    <Target className="h-6 w-6 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold tracking-tight text-white">150+</div>
                    <div className="text-sm text-zinc-400">Growth Systems Delivered</div>
                  </div>
                </div>

                {/* Progress Bar Section */}
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">Client Retention</span>
                    <span className="text-orange-400 font-medium">98%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/50">
                    <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-orange-500 to-amber-300" />
                  </div>
                </div>

                <div className="h-px w-full bg-white/10 mb-6" />

                {/* Mini Stats Grid */}
                <div className="grid grid-cols-5 gap-2 items-center text-center">
                  <StatItem value="Analytics" label="Driven Execution" />
                  <div className="w-px h-8 bg-white/10 mx-auto" />
                  <StatItem value="Intelligence led" label="Brand Strategy" />
                  <div className="w-px h-8 bg-white/10 mx-auto" />
                  <StatItem value="100%" label="Predictable" />
                </div>

                {/* Tag Pills */}
                <div className="mt-8 flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-300">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    ACTIVE
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-300">
                    <Crown className="w-3 h-3 text-yellow-500 animate-bounce" />
                    PREMIUM
                  </div>
                </div>
              </div>
            </TiltCard>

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
                  {/* Triple list for seamless loop */}
                  {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 opacity-50 transition-all hover:opacity-100 hover:scale-105 cursor-default grayscale hover:grayscale-0"
                    >
                      {/* Brand Icon */}
                      <client.icon className="h-6 w-6 text-white fill-current" />
                      {/* Brand Name */}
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

'use client'

import React, { ReactNode } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { Calendar, LucideIcon, MapIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { VerticalType } from '@/lib/types'
import { interactiveFeaturesContent } from '@/lib/verticals/content'
import { RevealSection } from '@/components/animations/reveal-section'

interface InteractiveFeaturesProps {
  vertical?: VerticalType
}

export function InteractiveFeatures({ vertical = 'general' }: InteractiveFeaturesProps) {
  const current = interactiveFeaturesContent[vertical]

  return (
    <section className="relative py-24 bg-transparent border-t border-white/5 overflow-hidden z-10">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl">
        
        {/* Section Header */}
        <RevealSection>
          <div className="mb-16 text-center">
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              Intelligence in Action
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base font-light">
              Explore the live behavioral metrics and event models mapping directly to your bottom line.
            </p>
          </div>
        </RevealSection>

        <div className="mx-auto grid gap-6 lg:grid-cols-2">
          
          {/* Card 1: Behavior/Location Tracking Card */}
          <FeatureCard className="bg-black/25 border-white/10 backdrop-blur-md overflow-hidden rounded-xl">
            <CardHeader className="pb-3">
              <CardHeading
                icon={MapIcon}
                title={current.card1.title}
                description={current.card1.desc}
              />
            </CardHeader>

            <div className="relative mb-6 border-t border-dashed border-white/10 sm:mb-0">
              <div className="absolute inset-0 [background:radial-gradient(120%_120%_at_50%_0%,transparent_50%,rgba(249,115,22,0.05)_100%)]"></div>
              <div className="aspect-[76/59] p-1 px-6 flex items-center justify-center">
                <DualModeImage
                  darkSrc="https://tailark.com/_next/image?url=%2Fpayments.png&w=3840&q=75"
                  lightSrc="https://tailark.com/_next/image?url=%2Fpayments-light.png&w=3840&q=75"
                  alt="attribution illustration"
                  width={1207}
                  height={929}
                  className="rounded-lg object-contain max-h-full"
                />
              </div>
            </div>
          </FeatureCard>

          {/* Card 2: Scheduling/Attribution Card */}
          <FeatureCard className="bg-black/25 border-white/10 backdrop-blur-md overflow-hidden rounded-xl">
            <CardHeader className="pb-3">
              <CardHeading
                icon={Calendar}
                title={current.card2.title}
                description={current.card2.desc}
              />
            </CardHeader>

            <CardContent>
              <div className="relative mb-6 sm:mb-0">
                <div className="absolute -inset-6 [background:radial-gradient(50%_50%_at_75%_50%,transparent,rgba(0,0,0,0.85)_100%)]"></div>
                <div className="aspect-[76/59] border border-white/10 rounded-lg overflow-hidden flex items-center justify-center">
                  <DualModeImage
                    darkSrc="https://tailark.com/_next/image?url=%2Forigin-cal-dark.png&w=3840&q=75"
                    lightSrc="https://tailark.com/_next/image?url=%2Forigin-cal.png&w=3840&q=75"
                    alt="calendar sequence illustration"
                    width={1207}
                    height={929}
                    className="object-contain max-h-full"
                  />
                </div>
              </div>
            </CardContent>
          </FeatureCard>

          {/* Card 3: Wide Reminders Card */}
          <FeatureCard className="p-8 lg:col-span-2 bg-black/25 border-white/10 backdrop-blur-md rounded-xl flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.p 
                key={vertical}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mx-auto my-8 max-w-2xl text-balance text-center text-xl sm:text-2xl font-semibold text-white tracking-wide leading-relaxed"
              >
                {current.card3.desc}
              </motion.p>
            </AnimatePresence>

            <div className="flex justify-center gap-6 sm:gap-12 overflow-hidden py-4">
              <CircularUI
                label="Attributed Intent"
                circles={[{ pattern: 'border' }, { pattern: 'border' }]}
              />

              <CircularUI
                label="Counselor Sync"
                circles={[{ pattern: 'none' }, { pattern: 'primary' }]}
              />

              <CircularUI
                label="Conversion Match"
                circles={[{ pattern: 'blue' }, { pattern: 'none' }]}
              />

              <CircularUI
                label="Closed Loop"
                circles={[{ pattern: 'primary' }, { pattern: 'none' }]}
                className="hidden sm:block"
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
  <Card className={cn('group relative rounded-xl border border-white/10 shadow-zinc-950/5 hover:border-orange-500/30 transition-colors duration-300', className)}>
    <CardDecorator />
    {children}
  </Card>
)

const CardDecorator = () => (
  <>
    <span className="border-orange-500 absolute -left-px -top-px block size-3 border-l-2 border-t-2 rounded-tl-[10px]"></span>
    <span className="border-orange-500 absolute -right-px -top-px block size-3 border-r-2 border-t-2 rounded-tr-[10px]"></span>
    <span className="border-orange-500 absolute -bottom-px -left-px block size-3 border-b-2 border-l-2 rounded-bl-[10px]"></span>
    <span className="border-orange-500 absolute -bottom-px -right-px block size-3 border-b-2 border-r-2 rounded-br-[10px]"></span>
  </>
)

interface CardHeadingProps {
  icon: LucideIcon
  title: string
  description: string
}

const CardHeading = ({ icon: Icon, title, description }: CardHeadingProps) => (
  <div className="p-4 sm:p-6">
    <span className="text-orange-400 flex items-center gap-2 text-xs font-mono tracking-widest uppercase">
      <Icon className="size-4" />
      {title}
    </span>
    <p className="mt-6 text-lg sm:text-xl font-bold text-white tracking-wide leading-snug">{description}</p>
  </div>
)

interface DualModeImageProps {
  darkSrc: string
  lightSrc: string
  alt: string
  width: number
  height: number
  className?: string
}

const DualModeImage = ({ darkSrc, lightSrc, alt, width, height, className }: DualModeImageProps) => (
  <>
    <img
      src={darkSrc}
      className={cn('hidden dark:block', className)}
      alt={`${alt} dark`}
      width={width}
      height={height}
    />
    <img
      src={lightSrc}
      className={cn('shadow dark:hidden', className)}
      alt={`${alt} light`}
      width={width}
      height={height}
    />
  </>
)

interface CircleConfig {
  pattern: 'none' | 'border' | 'primary' | 'blue'
}

interface CircularUIProps {
  label: string
  circles: CircleConfig[]
  className?: string
}

const CircularUI = ({ label, circles, className }: CircularUIProps) => (
  <div className={cn("flex flex-col items-center", className)}>
    <div className="bg-gradient-to-b from-white/10 size-fit rounded-2xl to-transparent p-px">
      <div className="bg-gradient-to-b from-black/80 to-zinc-950 relative flex aspect-square w-fit items-center -space-x-3 rounded-[15px] p-4">
        {circles.map((circle, i) => (
          <div
            key={i}
            className={cn('size-8 rounded-full border border-white/10 sm:size-9 shadow-inner', {
              'border-orange-500 bg-orange-500/10': circle.pattern === 'none',
              'border-orange-500 bg-[repeating-linear-gradient(-45deg,rgba(255,255,255,0.08),rgba(255,255,255,0.08)_1px,transparent_1px,transparent_4px)]': circle.pattern === 'border',
              'border-orange-400 bg-[repeating-linear-gradient(-45deg,rgba(249,115,22,0.2),rgba(249,115,22,0.2)_1px,transparent_1px,transparent_4px)]': circle.pattern === 'primary',
              'z-1 border-blue-500 bg-[repeating-linear-gradient(-45deg,rgba(59,130,246,0.25),rgba(59,130,246,0.25)_1px,transparent_1px,transparent_4px)]': circle.pattern === 'blue',
            })}></div>
        ))}
      </div>
    </div>
    <span className="text-zinc-500 mt-2 block text-center text-xs tracking-wider font-mono">{label}</span>
  </div>
)

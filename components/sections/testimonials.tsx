"use client"

import React from "react"
import { motion } from "framer-motion"
import { RevealSection } from "@/components/animations/reveal-section"

interface Testimonial {
  text: string
  image: string
  name: string
  role: string
}

const testimonials: Testimonial[] = [
  {
    text: "GeoDisha completely transformed our digital admissions pipeline. Within 3 months, our student enrollment acquisition cost fell by 42%.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
    name: "Dr. Aranya Sen",
    role: "Director of Admissions, Landmark University"
  },
  {
    text: "The geofencing precision is unbelievable. We targeted major hospital centers and saw a 3x increase in enterprise healthcare software demos.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
    name: "Vikram Malhotra",
    role: "VP of Growth, Apex RCM Solutions"
  },
  {
    text: "For our film campaign, GeoDisha tracked trailers velocity and regional sentiment heatmaps. The opening weekend grossed 150% of our target.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
    name: "Rhea Banerjee",
    role: "Executive Producer, CineVerse Films"
  },
  {
    text: "We consolidated our retail footprints under their location intelligence matrix. Foot traffic conversion rates doubled inside four weeks.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
    name: "Sanjay Singhania",
    role: "CEO, Singhania Retail Brands"
  },
  {
    text: "The peak-hour ordering discovery loop maps GMP actions straight to ad spend. Our neighborhood delivery revenues grew by 65%.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop",
    name: "Chef Maya Roy",
    role: "Co-Founder, Tandoor & Co."
  },
  {
    text: "A truly analytics-first B2B growth partner. They don't just run campaigns; they build predictable intelligence-led growth engines.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop",
    name: "Kabir Das",
    role: "Chief Strategy Officer, Nexa B2B Group"
  }
]

export const TestimonialsColumn = (props: {
  className?: string
  testimonials: Testimonial[]
  duration?: number
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div 
                  className="p-8 rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/40 dark:bg-black/20 shadow-lg shadow-zinc-950/5 dark:shadow-orange-500/5 max-w-xs w-full transition-colors hover:border-orange-500/20" 
                  key={i}
                >
                  <div className="text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                    "{text}"
                  </div>
                  <div className="flex items-center gap-3 mt-5 border-t border-zinc-200 dark:border-white/5 pt-4">
                    <img
                      width={40}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full object-cover ring-1 ring-orange-500/30"
                    />
                    <div className="flex flex-col">
                      <div className="font-semibold text-xs tracking-tight text-zinc-900 dark:text-white leading-tight">
                        {name}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400 tracking-tight mt-0.5">
                        {role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  )
}

export function Testimonials() {
  const firstColumn = testimonials.slice(0, 2)
  const secondColumn = testimonials.slice(2, 4)
  const thirdColumn = testimonials.slice(4, 6)

  return (
    <section className="relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 bg-transparent border-t border-zinc-200 dark:border-white/5 overflow-hidden">
      {/* Dynamic ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-orange-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <RevealSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-zinc-900 dark:text-white mb-4 text-balance">
              Validated Outcomes from the Field
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-light">
              What our partners say about GeoDisha's analytics-first systems and B2B growth engines.
            </p>
          </div>
        </RevealSection>

        {/* Scrollable Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[480px] overflow-hidden relative">
          {/* Masking overlay gradients */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[var(--gradient-background-start)] to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[var(--gradient-background-end)] to-transparent z-10 pointer-events-none" />

          <TestimonialsColumn testimonials={firstColumn} duration={12} className="flex justify-center" />
          <TestimonialsColumn testimonials={secondColumn} duration={16} className="hidden md:flex justify-center" />
          <TestimonialsColumn testimonials={thirdColumn} duration={10} className="hidden md:flex justify-center" />
        </div>
      </div>
    </section>
  )
}

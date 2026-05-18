'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Mail, Phone, MapPin, Linkedin, Twitter, ArrowRight, X, ChevronDown } from 'lucide-react'
import { HoverButton } from '@/components/ui/hover-button'

interface NavigationProps {
  className?: string
}

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Our Approach', href: '/approach' },
  { label: 'Intelligence Model', href: '/intelligence' },
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
]

const solutionsList = [
  { label: 'Higher Education', href: '/solutions/education' },
  { label: 'Film & Entertainment', href: '/solutions/entertainment' },
  { label: 'Healthcare & RCM', href: '/solutions/healthcare' },
  { label: 'Retail Brands', href: '/solutions/retail' },
  { label: 'Food & Beverage', href: '/solutions/food-and-beverage' }
]

export function Navigation({ className = '' }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'border-b border-white/10'
            : 'bg-transparent',
          className
        )}
      >
        <AnimatePresence>
          {isScrolled && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-0 backdrop-blur-xl bg-black/40 border-b border-white/10"
            />
          )}
        </AnimatePresence>

        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/geodisha-logo.png"
              alt="Geo Disha Digital"
              width={400}
              height={120}
              loading="eager"
              className="h-32 w-auto object-contain brightness-110"
              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 relative py-2 group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-orange-500 transition-all duration-300 group-hover:w-full" />
            </Link>

            {/* Desktop Solutions Dropdown */}
            <div 
              className="relative py-2 group cursor-pointer"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <div className="text-sm font-medium text-white/70 group-hover:text-white flex items-center gap-1 transition-colors duration-300">
                Solutions
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 text-orange-500" />
              </div>
              
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-2xl p-2 shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50"
                  >
                    {solutionsList.map((sol) => (
                      <Link
                        key={sol.label}
                        href={sol.href}
                        className="block px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
                      >
                        {sol.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.slice(1).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-300 relative py-2 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-orange-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Link
              href="/about#contact"
              className="hidden lg:block text-sm text-white/70 hover:text-white transition-colors duration-300"
            >
              Contact
            </Link>
            <Link href="/about#contact" className="hidden sm:flex">
              <HoverButton className="bg-orange-500/20 text-orange-500 border border-orange-500/50 !py-2 !px-4 !text-sm shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                Get Started
              </HoverButton>
            </Link>

            {/* Premium Hamburger Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 focus:outline-none z-50 text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              <motion.div
                animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-[2px] bg-white rounded-full"
              />
              <motion.div
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.1 }}
                className="w-5 h-[2px] bg-white rounded-full"
              />
              <motion.div
                animate={isMobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-[2px] bg-white rounded-full"
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Modern Slide-over Full-screen Hamburger Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md md:hidden"
            />

            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] h-screen z-50 md:hidden bg-black/80 backdrop-blur-2xl border-l border-white/10 shadow-[0_0_50px_rgba(249,115,22,0.15)] flex flex-col"
            >
              {/* Drawer Glow Background Effect */}
              <div className="absolute top-0 right-0 -mr-24 -mt-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-72 w-72 rounded-full bg-red-500/10 blur-3xl pointer-events-none" />

              {/* Header */}
              <div className="px-6 h-20 border-b border-white/10 flex items-center justify-between relative z-10">
                <Image
                  src="/geodisha-logo.png"
                  alt="Geo Disha Digital"
                  width={200}
                  height={60}
                  className="h-20 w-auto object-contain brightness-110"
                />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto py-10 px-8 flex flex-col justify-between relative z-10">
                <nav className="flex flex-col gap-6">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.4 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group flex items-center justify-between text-xl font-semibold text-white/80 hover:text-white transition-colors duration-300 py-2 border-b border-white/5"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-orange-500 text-sm font-mono opacity-50">0{index + 1}</span>
                          {item.label}
                        </span>
                        <ArrowRight className="w-5 h-5 text-orange-500 opacity-0 -translate-x-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                      </Link>
                    </motion.div>
                  ))}

                  {/* Solutions Section inside mobile drawer */}
                  <div className="border-t border-white/5 pt-4 mt-2">
                    <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block mb-3 pl-3">SOLUTIONS BY INDUSTRY</span>
                    <div className="flex flex-col gap-2 pl-3">
                      {solutionsList.map((sol) => (
                        <Link
                          key={sol.label}
                          href={sol.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-orange-400 transition-colors py-1.5 block"
                        >
                          • {sol.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </nav>

                {/* Footer Section inside Drawer */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="pt-10 border-t border-white/10 flex flex-col gap-6"
                >
                  {/* Contact Details */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">GET IN TOUCH</h4>
                    <div className="flex flex-col gap-3">
                      <a href="mailto:hello@geodishadigital.com" className="flex items-center gap-3 text-sm text-zinc-400 hover:text-orange-400 transition-colors">
                        <Mail className="w-4 h-4 text-orange-500" />
                        hello@geodishadigital.com
                      </a>
                      <a href="tel:+15550192834" className="flex items-center gap-3 text-sm text-zinc-400 hover:text-orange-400 transition-colors">
                        <Phone className="w-4 h-4 text-orange-500" />
                        +1 (555) 019-2834
                      </a>
                      <div className="flex items-center gap-3 text-sm text-zinc-400">
                        <MapPin className="w-4 h-4 text-orange-500" />
                        Silicon Valley, CA
                      </div>
                    </div>
                  </div>

                  {/* Social Handles */}
                  <div className="flex items-center gap-4">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:border-orange-500/50 hover:bg-orange-500/10 transition-all duration-300"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

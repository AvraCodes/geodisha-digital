'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
import { BackgroundGradientAnimation } from '@/components/animations/background-gradient'
import { GlassButton } from '@/components/ui/glass-button'

interface NavigationProps {
  className?: string
}

const navItems = [
  { label: 'Our Approach', href: '#approach' },
  { label: 'Intelligence Model', href: '#intelligence-model' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
]

export function Navigation({ className = '' }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-hidden',
          isScrolled 
            ? 'border-b border-border/50' 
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
              className="absolute inset-0 z-0"
            >
              <BackgroundGradientAnimation 
                interactive={false} 
                containerClassName="absolute inset-0 opacity-80" 
              />
              <div className="absolute inset-0 backdrop-blur-[60px] bg-black/50" />
            </motion.div>
          )}
        </AnimatePresence>

        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Geo Disha Digital"
              width={98}
              height={32}
              loading="eager"
              className="h-7 w-auto object-contain brightness-110"
              style={{ mixBlendMode: 'screen' }}
              priority
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm text-white/70 hover:text-white transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Link
              href="#contact"
              className="hidden sm:block text-sm text-white/70 hover:text-white transition-colors duration-300"
            >
              Contact
            </Link>
            <GlassButton asChild size="sm" className="hidden sm:flex bg-orange-500/20 text-orange-500 border border-orange-500/50">
              <Link href="#demo">Get Started</Link>
            </GlassButton>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 md:hidden"
          >
            <div className="glass border-b border-border/50 px-6 py-8">
              <nav className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg text-foreground py-2"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border/50 mt-4 flex flex-col gap-4">
                  <Link
                    href="#contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg text-muted-foreground"
                  >
                    Contact
                  </Link>
                  <Link
                    href="#demo"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-primary text-primary-foreground rounded-lg glow-orange"
                  >
                    Get Started
                  </Link>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

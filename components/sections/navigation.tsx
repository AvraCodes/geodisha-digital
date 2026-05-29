'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const AnimatedNavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <Link 
      href={href} 
      className={cn(
        "relative inline-block text-sm text-zinc-600 hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400 transition-all duration-300 ease-out whitespace-nowrap",
        "hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] font-medium"
      )}
    >
      {children}
    </Link>
  );
};

const solutionsList = [
  { label: 'Higher Education', href: '/solutions/education' },
  { label: 'Film & Entertainment', href: '/solutions/entertainment' },
  { label: 'Healthcare & RCM', href: '/solutions/healthcare' },
  { label: 'Retail Brands', href: '/solutions/retail' },
  { label: 'Food & Beverage', href: '/solutions/food-and-beverage' }
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [headerShapeClass, setHeaderShapeClass] = useState('rounded-full');
  const [isVisible, setIsVisible] = useState(true);
  
  const shapeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastScrollY = useRef(0);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Shape animation transition logic
  useEffect(() => {
    if (shapeTimeoutRef.current) {
      clearTimeout(shapeTimeoutRef.current);
    }

    if (isOpen) {
      setHeaderShapeClass('rounded-2xl');
    } else {
      shapeTimeoutRef.current = setTimeout(() => {
        setHeaderShapeClass('rounded-full');
      }, 300);
    }

    return () => {
      if (shapeTimeoutRef.current) {
        clearTimeout(shapeTimeoutRef.current);
      }
    };
  }, [isOpen]);

  // Smart Hide-on-Scroll Down, Show-on-Scroll Up behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Ignore very small scroll movements to prevent stuttering
      if (Math.abs(currentScrollY - lastScrollY.current) < 5) return;

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        // Scrolling down & past threshold - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const logoElement = (
    <Link 
      href="/" 
      onClick={handleLogoClick}
      className="h-16 sm:h-20 flex items-center shrink-0 relative z-10 cursor-pointer"
    >
      <Image
        src="/geodisha-logo.png"
        alt="GeoDisha logo"
        width={400}
        height={120}
        loading="eager"
        className="h-16 sm:h-20 w-auto object-contain brightness-115 transition-all duration-300 scale-[1.1] sm:scale-[1.2]"
        priority
      />
    </Link>
  );

  const navLinksData = [
    { label: 'Home', href: '/' },
    { label: 'Our Approach', href: '/approach' },
    { label: 'Intelligence Model', href: '/intelligence' },
    { label: 'Services', href: '/services' },
    { label: 'About Us', href: '/about' },
  ];

  const loginButtonElement = (
    <Link href="/about#contact" className="w-full sm:w-auto shrink-0 flex items-center">
      <button className="px-5 py-2 text-xs font-mono font-bold tracking-wider uppercase border border-zinc-300/80 dark:border-white/10 bg-zinc-100/50 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 rounded-full hover:border-orange-500/50 hover:text-zinc-900 dark:hover:text-white hover:bg-orange-500/10 dark:hover:bg-orange-500/10 transition-all duration-300 w-full sm:w-auto whitespace-nowrap">
        LogIn
      </button>
    </Link>
  );

  const signupButtonElement = (
    <div className="relative group w-full sm:w-auto shrink-0 flex items-center">
       <div className="absolute inset-0 -m-1 rounded-full
                     hidden sm:block
                     bg-orange-500
                     opacity-25 filter blur-md pointer-events-none
                     transition-all duration-300 ease-out
                     group-hover:opacity-40 group-hover:blur-lg group-hover:-m-2"></div>
       <Link href="/about#contact" className="w-full sm:w-auto">
         <button className="relative z-10 px-5.5 py-2 text-xs font-mono font-bold tracking-wider uppercase text-black bg-gradient-to-br from-orange-400 to-amber-500 rounded-full hover:from-orange-500 hover:to-amber-600 shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 w-full sm:w-auto whitespace-nowrap">
           Signup
         </button>
       </Link>
    </div>
  );

  return (
    <motion.header 
      initial={{ y: 0, x: "-50%" }}
      animate={{ y: isVisible ? 0 : -140, x: "-50%" }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={cn(
        "fixed top-3 sm:top-6 left-1/2 z-50",
        "flex flex-col items-center",
        "px-4 sm:px-8 py-0 backdrop-blur-xl", // No top/bottom padding to let logo touch the edges!
        headerShapeClass,
        "border border-zinc-200/80 dark:border-white/10 bg-white/75 dark:bg-black/35 shadow-[0_15px_35px_rgba(0,0,0,0.15)] dark:shadow-[0_15px_35px_rgba(0,0,0,0.6)]",
        "w-[calc(100%-2rem)] md:w-full md:max-w-5xl lg:max-w-6xl",
        "transition-[border-radius] duration-300 ease-in-out"
      )}
    >
      {/* Set explicit h-20 on the row container and use grid for perfect centering */}
      <div className="grid grid-cols-2 md:grid-cols-3 items-center w-full h-16 sm:h-20 gap-x-4">
        <div className="flex items-center justify-start h-full">
           {logoElement}
        </div>

        <nav className="hidden md:flex items-center justify-center space-x-6 text-sm h-full">
          {/* Render Home link */}
          <AnimatedNavLink href="/">Home</AnimatedNavLink>

          {/* Solutions Dropdown Menu */}
          <div 
            className="relative h-8 flex items-center group cursor-pointer"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600 dark:group-hover:text-orange-400 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] flex items-center gap-1 transition-all duration-300 ease-out whitespace-nowrap">
              Solutions
              <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180 text-orange-500" />
            </div>
            
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-black/95 backdrop-blur-2xl p-2 shadow-[0_10px_35px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.8)] z-50"
                >
                  {solutionsList.map((sol) => (
                    <Link
                      key={sol.label}
                      href={sol.href}
                      className="block px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-all"
                    >
                      {sol.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Render remaining links */}
          {navLinksData.slice(1).map((link) => (
            <AnimatedNavLink key={link.href} href={link.href}>
              {link.label}
            </AnimatedNavLink>
          ))}
        </nav>

        {/* Desktop ThemeToggle container aligned to end */}
        <div className="hidden md:flex items-center justify-end shrink-0 h-full">
          <ThemeToggle />
        </div>

        {/* Mobile menu trigger and toggle aligned to end */}
        <div className="flex md:hidden items-center justify-end h-full">
          <button className="flex items-center justify-center w-8 h-8 text-zinc-300 focus:outline-none" onClick={toggleMenu} aria-label={isOpen ? 'Close Menu' : 'Open Menu'}>
            {isOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            )}
          </button>
        </div>
      </div>

      <div className={`md:hidden flex flex-col items-center w-full transition-all ease-in-out duration-300 overflow-hidden
                       ${isOpen ? 'max-h-[1000px] opacity-100 pt-4 pb-6' : 'max-h-0 opacity-0 pt-0 pb-0 pointer-events-none'}`}>
        <nav className="flex flex-col items-center space-y-4 text-base w-full">
          {navLinksData.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-colors w-full text-center py-1">
              {link.label}
            </Link>
          ))}
          <div className="border-t border-zinc-200 dark:border-white/5 w-full pt-3">
            <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block text-center mb-2">SOLUTIONS</span>
            {solutionsList.map((sol) => (
              <Link
                key={sol.label}
                href={sol.href}
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400 transition-colors py-1.5 block text-center"
              >
                {sol.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="flex flex-col items-center space-y-4 mt-4 w-full border-t border-zinc-200 dark:border-white/5 pt-4">
          <div className="flex items-center justify-center gap-4 w-full">
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Theme Mode:</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.header>
  );
}

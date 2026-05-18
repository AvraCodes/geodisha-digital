'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AnimatedNavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const defaultTextColor = 'text-zinc-400 group-hover:text-white transition-colors duration-300';
  const hoverTextColor = 'text-orange-400 font-medium';
  const textSizeClass = 'text-sm';

  return (
    <Link href={href} className={cn("group relative inline-block overflow-hidden h-5 flex items-center", textSizeClass)}>
      <div className="flex flex-col transition-transform duration-500 ease-out transform group-hover:-translate-y-1/2">
        <span className={defaultTextColor}>{children}</span>
        <span className={hoverTextColor}>{children}</span>
      </div>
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
  const shapeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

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

  const logoElement = (
    <Link href="/" className="flex items-center gap-3">
      <div className="relative w-5 h-5 flex items-center justify-center bg-orange-500/10 rounded-full border border-orange-500/30">
        <span className="absolute w-1.5 h-1.5 rounded-full bg-orange-500 top-0 left-1/2 transform -translate-x-1/2 opacity-90 animate-pulse"></span>
        <span className="absolute w-1.5 h-1.5 rounded-full bg-orange-400 left-0 top-1/2 transform -translate-y-1/2 opacity-90"></span>
        <span className="absolute w-1.5 h-1.5 rounded-full bg-orange-400 right-0 top-1/2 transform -translate-y-1/2 opacity-90"></span>
        <span className="absolute w-1.5 h-1.5 rounded-full bg-orange-500 bottom-0 left-1/2 transform -translate-x-1/2 opacity-90"></span>
      </div>
      <span className="text-white text-base font-bold tracking-tight uppercase font-mono">
        GeoDisha<span className="text-orange-500">.</span>
      </span>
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
    <Link href="/about#contact" className="w-full sm:w-auto">
      <button className="px-4 py-2 sm:px-4 text-xs sm:text-xs font-mono font-bold tracking-wider uppercase border border-white/10 bg-white/5 text-zinc-300 rounded-full hover:border-orange-500/50 hover:text-white hover:bg-orange-500/10 transition-all duration-300 w-full sm:w-auto">
        LogIn
      </button>
    </Link>
  );

  const signupButtonElement = (
    <div className="relative group w-full sm:w-auto">
       <div className="absolute inset-0 -m-1.5 rounded-full
                     hidden sm:block
                     bg-orange-500
                     opacity-25 filter blur-md pointer-events-none
                     transition-all duration-300 ease-out
                     group-hover:opacity-40 group-hover:blur-lg group-hover:-m-2.5"></div>
       <Link href="/about#contact" className="w-full sm:w-auto">
         <button className="relative z-10 px-5 py-2 sm:px-5 text-xs sm:text-xs font-mono font-bold tracking-wider uppercase text-black bg-gradient-to-br from-orange-400 to-amber-500 rounded-full hover:from-orange-500 hover:to-amber-600 shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all duration-300 w-full sm:w-auto">
           Signup
         </button>
       </Link>
    </div>
  );

  return (
    <header className={cn(
      "fixed top-6 left-1/2 transform -translate-x-1/2 z-50",
      "flex flex-col items-center",
      "px-6 py-3.5 backdrop-blur-xl",
      headerShapeClass,
      "border border-white/10 bg-black/60 shadow-[0_15px_35px_rgba(0,0,0,0.6)]",
      "w-[calc(100%-2rem)] sm:w-auto",
      "transition-[border-radius] duration-300 ease-in-out"
    )}>

      <div className="flex items-center justify-between w-full gap-x-6 sm:gap-x-10">
        <div className="flex items-center">
           {logoElement}
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-sm">
          {/* Render Home link */}
          <AnimatedNavLink href="/">Home</AnimatedNavLink>

          {/* Solutions Dropdown Menu */}
          <div 
            className="relative py-2 group cursor-pointer"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <div className="text-sm font-medium text-zinc-400 group-hover:text-white flex items-center gap-1 transition-colors duration-300">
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
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-2xl border border-white/10 bg-black/95 backdrop-blur-2xl p-2 shadow-[0_10px_35px_rgba(0,0,0,0.8)] z-50"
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

          {/* Render remaining links */}
          {navLinksData.slice(1).map((link) => (
            <AnimatedNavLink key={link.href} href={link.href}>
              {link.label}
            </AnimatedNavLink>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          {loginButtonElement}
          {signupButtonElement}
        </div>

        <button className="md:hidden flex items-center justify-center w-8 h-8 text-zinc-300 focus:outline-none" onClick={toggleMenu} aria-label={isOpen ? 'Close Menu' : 'Open Menu'}>
          {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          )}
        </button>
      </div>

      <div className={`md:hidden flex flex-col items-center w-full transition-all ease-in-out duration-300 overflow-hidden
                       ${isOpen ? 'max-h-[1000px] opacity-100 pt-4' : 'max-h-0 opacity-0 pt-0 pointer-events-none'}`}>
        <nav className="flex flex-col items-center space-y-4 text-base w-full">
          {navLinksData.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-zinc-300 hover:text-white transition-colors w-full text-center py-1">
              {link.label}
            </Link>
          ))}
          <div className="border-t border-white/5 w-full pt-3">
            <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block text-center mb-2">SOLUTIONS</span>
            {solutionsList.map((sol) => (
              <Link
                key={sol.label}
                href={sol.href}
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-orange-400 transition-colors py-1.5 block text-center"
              >
                {sol.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="flex flex-col items-center space-y-4 mt-4 w-full border-t border-white/5 pt-4">
          {loginButtonElement}
          {signupButtonElement}
        </div>
      </div>
    </header>
  );
}

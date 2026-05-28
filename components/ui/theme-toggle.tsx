'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-8 h-8 rounded-full border border-zinc-200/10 dark:border-white/10 bg-zinc-100/5 dark:bg-white/5 animate-pulse" />
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`relative p-2 rounded-full border border-zinc-200/20 dark:border-white/10 bg-white/40 dark:bg-black/40 text-zinc-600 dark:text-zinc-300 hover:border-orange-500/50 dark:hover:border-orange-500/50 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-500/5 dark:hover:bg-orange-500/10 transition-all duration-300 overflow-hidden shadow-sm hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] flex items-center justify-center cursor-pointer ${className}`}
      aria-label="Toggle Theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.div
            key="sun"
            initial={{ y: 20, rotate: 90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -20, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex items-center justify-center size-5"
          >
            <Sun className="size-4.5 stroke-[2]" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ y: 20, rotate: 90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -20, rotate: -90, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex items-center justify-center size-5"
          >
            <Moon className="size-4.5 stroke-[2]" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

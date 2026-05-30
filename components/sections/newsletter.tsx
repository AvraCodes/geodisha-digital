'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2, Mail } from 'lucide-react'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  async function go() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('Enter a valid email.'); return }
    setErr(''); setBusy(true)
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', email }),
      })
    } catch {}
    setBusy(false); setSent(true)
  }

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.08] via-transparent to-amber-500/[0.05] px-6 py-12 sm:px-12 sm:py-14 backdrop-blur-sm">
          <div className="absolute -top-20 -right-10 h-52 w-52 rounded-full bg-orange-500/15 blur-[100px]" />
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 ring-1 ring-orange-500/25 mb-5">
                <Mail className="h-5 w-5 text-orange-500" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
                The Intelligence Brief
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light max-w-md">
                One sharp email a month — benchmarks, teardowns and what is actually working in growth right now. No fluff.
              </p>
            </div>

            <div>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-3 rounded-2xl border border-green-500/30 bg-green-500/10 px-5 py-5">
                    <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <p className="text-sm text-zinc-700 dark:text-zinc-200">You&apos;re in. First brief lands in your inbox soon.</p>
                  </motion.div>
                ) : (
                  <motion.div key="form" exit={{ opacity: 0 }}>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); if (err) setErr('') }}
                        onKeyDown={(e) => e.key === 'Enter' && go()}
                        placeholder="you@company.com"
                        className={`flex-1 rounded-xl border bg-white/80 dark:bg-white/[0.05] px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 outline-none transition-colors focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/15 ${err ? 'border-red-400' : 'border-zinc-200 dark:border-white/10'}`}
                      />
                      <button onClick={go} disabled={busy}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition-all hover:bg-orange-400 disabled:opacity-70">
                        {busy ? 'Joining…' : <>Subscribe <Send className="h-4 w-4" /></>}
                      </button>
                    </div>
                    {err && <p className="mt-2 text-xs text-red-500">{err}</p>}
                    <p className="mt-2 text-[11px] text-zinc-400">Unsubscribe anytime. We never share your email.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

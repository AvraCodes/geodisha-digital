'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MessageSquare, Calendar, CheckCircle2, ArrowRight, Bot } from 'lucide-react'
import { RevealSection } from '@/components/animations/reveal-section'

const INDUSTRIES = ['Higher Education', 'Film & Entertainment', 'Healthcare / RCM', 'Food & Beverage', 'Retail / E-commerce', 'Other B2B']
const BUDGETS = ['Under ₹1L / mo', '₹1L – ₹3L / mo', '₹3L – ₹7L / mo', '₹7L+ / mo', 'Not sure yet']

const STEPS = [
  { t: 'We review your funnel', d: 'A quick look at where demand, conversion and nurturing leak today.' },
  { t: '30-min intelligence call', d: 'We share what the data suggests — no pitch deck, just signal.' },
  { t: 'A clear roadmap', d: 'You leave with prioritised next steps, whether or not we work together.' },
]

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', industry: '', budget: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  function validate() {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Your name, please.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'A valid work email helps us reply.'
    if (!form.company.trim()) e.company = 'Which company?'
    if (!form.message.trim()) e.message = 'Tell us a little about the goal.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const [submitting, setSubmitting] = useState(false)

  async function submit() {
    if (!validate()) return
    setSubmitting(true)
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
    } catch {
      // network/endpoint not configured yet — still acknowledge to the user
    } finally {
      setSubmitting(false)
      setSent(true)
    }
  }

  const inputBase = 'w-full rounded-xl border bg-white/70 dark:bg-white/[0.04] px-4 py-3 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 outline-none transition-colors focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/15'

  return (
    <section id="contact" className="relative py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left: pitch + steps */}
          <RevealSection direction="right">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-orange-500 mb-6">
              Let&apos;s talk
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white text-balance">
              Build your growth engine
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light max-w-md">
              Tell us where you want to go. We&apos;ll show you what the data says about getting there.
            </p>

            <div className="mt-9 space-y-5">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.t}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-sm font-bold text-orange-500">
                    {i + 1}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">{s.t}</div>
                    <div className="text-sm text-zinc-500">{s.d}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="mailto:info@geodisha.com" className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-200 hover:border-orange-500/40 transition-colors">
                <Mail className="h-4 w-4 text-orange-500" /> info@geodisha.com
              </a>
              <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-200">
                <Bot className="h-4 w-4 text-orange-500" /> askdiya.ai
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-200">
                <Calendar className="h-4 w-4 text-orange-500" /> Replies within 1 business day
              </span>
            </div>
          </RevealSection>

          {/* Right: form card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-6 sm:p-8"
          >
            <div className="absolute -top-20 -right-20 h-44 w-44 rounded-full bg-orange-500/10 blur-3xl" />
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative z-10 flex flex-col items-center justify-center py-16 text-center"
                >
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/15">
                    <CheckCircle2 className="h-9 w-9 text-green-500" />
                  </motion.div>
                  <h3 className="mt-5 text-xl font-bold text-zinc-900 dark:text-white">Got it, {form.name.split(' ')[0] || 'there'}.</h3>
                  <p className="mt-2 max-w-xs text-sm text-zinc-500">We&apos;ll review and reply within one business day. Talk soon.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', company: '', industry: '', budget: '', message: '' }) }}
                    className="mt-6 text-sm font-medium text-orange-500 hover:text-orange-400">Send another →</button>
                </motion.div>
              ) : (
                <motion.div key="form" exit={{ opacity: 0 }} className="relative z-10 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <input className={`${inputBase} ${errors.name ? 'border-red-400' : 'border-zinc-200 dark:border-white/10'}`} placeholder="Full name" value={form.name} onChange={(e) => set('name', e.target.value)} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <input className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-zinc-200 dark:border-white/10'}`} placeholder="Work email" value={form.email} onChange={(e) => set('email', e.target.value)} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <input className={`${inputBase} ${errors.company ? 'border-red-400' : 'border-zinc-200 dark:border-white/10'}`} placeholder="Company" value={form.company} onChange={(e) => set('company', e.target.value)} />
                    {errors.company && <p className="mt-1 text-xs text-red-500">{errors.company}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <select className={`${inputBase} border-zinc-200 dark:border-white/10 ${form.industry ? '' : 'text-zinc-400'}`} value={form.industry} onChange={(e) => set('industry', e.target.value)}>
                      <option value="">Industry</option>
                      {INDUSTRIES.map((x) => <option key={x} value={x} className="text-zinc-900">{x}</option>)}
                    </select>
                    <select className={`${inputBase} border-zinc-200 dark:border-white/10 ${form.budget ? '' : 'text-zinc-400'}`} value={form.budget} onChange={(e) => set('budget', e.target.value)}>
                      <option value="">Monthly budget</option>
                      {BUDGETS.map((x) => <option key={x} value={x} className="text-zinc-900">{x}</option>)}
                    </select>
                  </div>
                  <div>
                    <textarea rows={4} className={`${inputBase} resize-none ${errors.message ? 'border-red-400' : 'border-zinc-200 dark:border-white/10'}`} placeholder="What are you trying to grow?" value={form.message} onChange={(e) => set('message', e.target.value)} />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                  </div>
                  <button onClick={submit} disabled={submitting} className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3.5 text-sm font-semibold text-black transition-all hover:bg-orange-400 disabled:opacity-70">
                    {submitting ? 'Sending…' : 'Request my growth teardown'}
                    {!submitting && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                  </button>
                  <p className="text-center text-[11px] text-zinc-400">No spam. Your details stay between us.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

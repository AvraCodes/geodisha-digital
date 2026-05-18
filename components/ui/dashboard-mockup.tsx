'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ── sparkline data ─────────────────────────────────────────────
const sparkPoints = (data: number[], w = 120, h = 36) => {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min || 1)) * h
    return `${x},${y}`
  })
  return pts.join(' ')
}

const dashboardData = [
  // Index 0: Overview
  {
    title: 'Overview',
    subtitle: 'System Metrics Summary',
    metrics: [
      { label: 'Demand Intelligence Score',  value: '94',  unit: '/100', trend: '+12', up: true,  spark: [60,65,63,71,75,78,82,88,91,94] },
      { label: 'Qualified Lead Conversion',  value: '4.8', unit: '%',    trend: '+0.9', up: true,  spark: [2.8,3,3.2,3.5,3.6,3.9,4.1,4.4,4.6,4.8] },
      { label: 'Cost Per Qualified Lead',    value: '₹680',unit: '',     trend: '-14%', up: true,  spark: [920,890,860,820,790,780,760,730,710,680] },
      { label: 'Avg. Intent-to-Conversion',  value: '11',  unit: ' days',trend: '-4',   up: true,  spark: [18,17,16,16,15,14,14,13,12,11] },
    ],
    funnel: [
      { stage: 'Anonymous Visitor', value: 12480, pct: 100, color: '#f97316' },
      { stage: 'Known Lead',        value: 4130,  pct: 33,  color: '#fb923c' },
      { stage: 'Engaged Lead',      value: 1860,  pct: 15,  color: '#fdba74' },
      { stage: 'Sales-Ready',       value: 622,   pct: 5,   color: '#fed7aa' },
      { stage: 'Customer',          value: 186,   pct: 1.5, color: '#ffedd5' },
    ],
    channels: [
      { channel: 'Organic Search',    intent: 92, leads: 380, cpl: '₹0',   status: 'top' },
      { channel: 'Paid Search',       intent: 84, leads: 210, cpl: '₹820', status: 'good' },
      { channel: 'Social (LinkedIn)',  intent: 71, leads: 155, cpl: '₹940', status: 'good' },
      { channel: 'Email Automation',  intent: 88, leads: 190, cpl: '₹120', status: 'top' },
      { channel: 'WhatsApp Sequence', intent: 79, leads: 140, cpl: '₹200', status: 'good' },
    ],
    bottomText: 'No channel is scaled without evidence.'
  },
  // Index 1: Demand
  {
    title: 'Demand',
    subtitle: 'Search & Query Pull Analysis',
    metrics: [
      { label: 'Search Query Volume',  value: '148K', unit: '',    trend: '+18%', up: true,  spark: [110,115,120,128,131,135,138,142,145,148] },
      { label: 'Brand Search Share',   value: '32.4', unit: '%',    trend: '+4.2', up: true,  spark: [26,27,28,28,29,30,30,31,31,32.4] },
      { label: 'Intent Action Ratio',  value: '8.2',  unit: '%',    trend: '+1.1', up: true,  spark: [6.1,6.3,6.5,6.9,7.1,7.2,7.5,7.8,8.0,8.2] },
      { label: 'Competitor Keyword Gap',value: '-15',  unit: '%',    trend: '-8%',  up: true,  spark: [28,26,24,22,21,19,18,17,16,15] },
    ],
    funnel: [
      { stage: 'Total Impressions',  value: 148000, pct: 100, color: '#f97316' },
      { stage: 'Click-Throughs',     value: 12480,  pct: 8.4,  color: '#fb923c' },
      { stage: 'Intent Viewers',     value: 3840,   pct: 2.5,  color: '#fdba74' },
      { stage: 'Form Explorations',  value: 920,    pct: 0.6,  color: '#fed7aa' },
      { stage: 'Validated Enquiries',value: 186,    pct: 0.12, color: '#ffedd5' },
    ],
    channels: [
      { channel: 'Direct Queries',    intent: 95, leads: 420, cpl: '₹0',   status: 'top' },
      { channel: 'Competitor Kws',    intent: 78, leads: 95,  cpl: '₹1240',status: 'good' },
      { channel: 'Geographic Radius', intent: 89, leads: 310, cpl: '₹310', status: 'top' },
      { channel: 'Brand Keywords',    intent: 98, leads: 680, cpl: '₹80',  status: 'top' },
      { channel: 'Generic Query',     intent: 72, leads: 145, cpl: '₹990', status: 'good' },
    ],
    bottomText: 'Deep query intelligence maps high-converting search intent.'
  },
  // Index 2: Leads
  {
    title: 'Leads',
    subtitle: 'Behavioral Intent Scoring',
    metrics: [
      { label: 'Total Active Leads',   value: '4,130',unit: '',    trend: '+15%', up: true,  spark: [3100,3250,3380,3500,3610,3720,3810,3920,4010,4130] },
      { label: 'Behavioral Score Avg', value: '72',   unit: '/100', trend: '+8',   up: true,  spark: [62,63,65,66,68,69,70,71,71,72] },
      { label: 'Objections Resolved',  value: '68',   unit: '%',    trend: '+14',  up: true,  spark: [52,53,56,58,60,61,63,65,66,68] },
      { label: 'Lead Qualification Rate',value:'45',  unit: '%',    trend: '+6',   up: true,  spark: [38,39,40,41,42,42,43,44,45,45] },
    ],
    funnel: [
      { stage: 'Captured Leads',     value: 4130, pct: 100, color: '#f97316' },
      { stage: 'Profile Filled',     value: 2420, pct: 58,  color: '#fb923c' },
      { stage: 'High Score Leads',   value: 1210, pct: 29,  color: '#fdba74' },
      { stage: 'Counselor Schedule', value: 480,  pct: 11,  color: '#fed7aa' },
      { stage: 'Active Opportunity', value: 186,  pct: 4.5, color: '#ffedd5' },
    ],
    channels: [
      { channel: 'Inbound Forms',     intent: 83, leads: 190, cpl: '₹450', status: 'good' },
      { channel: 'Chatbot Enquiries', intent: 78, leads: 310, cpl: '₹280', status: 'good' },
      { channel: 'Event Scans',       intent: 65, leads: 120, cpl: '₹890', status: 'good' },
      { channel: 'Document Download', intent: 72, leads: 520, cpl: '₹150', status: 'good' },
      { channel: 'Direct Calls',      intent: 94, leads: 85,  cpl: '₹220', status: 'top' },
    ],
    bottomText: 'Sales is activated only when behavior proves intent.'
  },
  // Index 3: Channels
  {
    title: 'Channels',
    subtitle: 'Multi-Channel Efficiency',
    metrics: [
      { label: 'Active Ad Channels',   value: '5',    unit: '',    trend: '0',    up: true,  spark: [5,5,5,5,5,5,5,5,5,5] },
      { label: 'Ad Spend Efficiency',  value: '4.2',  unit: 'x',   trend: '+0.8', up: true,  spark: [3.2,3.4,3.5,3.6,3.8,3.8,3.9,4.0,4.1,4.2] },
      { label: 'Click-To-Lead Rate',   value: '3.2',  unit: '%',    trend: '+0.4', up: true,  spark: [2.7,2.8,2.9,2.9,3.0,3.1,3.1,3.2,3.2,3.2] },
      { label: 'Top Channel ROAS',     value: '6.8',  unit: 'x',   trend: '+1.2', up: true,  spark: [5.2,5.5,5.6,5.8,6.0,6.2,6.3,6.5,6.6,6.8] },
    ],
    funnel: [
      { stage: 'Paid Ads Traffic',   value: 38400, pct: 100, color: '#f97316' },
      { stage: 'Active Clicks',      value: 2120,  pct: 5.5,  color: '#fb923c' },
      { stage: 'Landing Dwellers',   value: 890,   pct: 2.3,  color: '#fdba74' },
      { stage: 'Retargeted Opens',   value: 410,   pct: 1.0,  color: '#fed7aa' },
      { stage: 'Direct Sales',       value: 62,    pct: 0.16, color: '#ffedd5' },
    ],
    channels: [
      { channel: 'Google Search Ads', intent: 91, leads: 480, cpl: '₹780',  status: 'top' },
      { channel: 'Meta Location Ads', intent: 74, leads: 320, cpl: '₹410',  status: 'good' },
      { channel: 'LinkedIn B2B Ads',  intent: 82, leads: 110, cpl: '₹1450', status: 'good' },
      { channel: 'Programmatic Disp', intent: 55, leads: 65,  cpl: '₹1120', status: 'good' },
      { channel: 'Local Radius Maps', intent: 87, leads: 290, cpl: '₹190',  status: 'top' },
    ],
    bottomText: 'No channel is scaled without evidence.'
  },
  // Index 4: Conversion
  {
    title: 'Conversion',
    subtitle: 'Sales Pipe Conversion Velocity',
    metrics: [
      { label: 'Conversion Rate',      value: '1.5',  unit: '%',    trend: '+0.3', up: true,  spark: [1.1,1.2,1.2,1.3,1.3,1.4,1.4,1.5,1.5,1.5] },
      { label: 'Avg. Contract Value',  value: '₹48K', unit: '',     trend: '+8%',  up: true,  spark: [42,43,44,45,45,46,47,47,48,48] },
      { label: 'Sales Velocity Index', value: '88',   unit: '',     trend: '+14',  up: true,  spark: [72,74,76,78,80,82,83,85,86,88] },
      { label: 'Rep Efficiency Rating',value: '9.2',  unit: '/10',  trend: '+0.8', up: true,  spark: [8.2,8.4,8.5,8.7,8.8,8.9,9.0,9.1,9.1,9.2] },
    ],
    funnel: [
      { stage: 'Sales Ready Ops',    value: 622, pct: 100, color: '#f97316' },
      { stage: 'Accepted Leads',     value: 450, pct: 72,  color: '#fb923c' },
      { stage: 'Consultation Done',  value: 320, pct: 51,  color: '#fdba74' },
      { stage: 'Proposal Sent',      value: 210, pct: 33,  color: '#fed7aa' },
      { stage: 'Won Customers',      value: 186, pct: 29,  color: '#ffedd5' },
    ],
    channels: [
      { channel: 'Direct Sales Reps', intent: 96, leads: 210, cpl: '₹1800', status: 'top' },
      { channel: 'Inbound Automate',  intent: 88, leads: 145, cpl: '₹120',  status: 'top' },
      { channel: 'Objections Resolve',intent: 92, leads: 85,  cpl: '₹900',  status: 'top' },
      { channel: 'Self-Serve Portal', intent: 99, leads: 180, cpl: '₹80',   status: 'top' },
      { channel: 'Counselor Enrolls', intent: 95, leads: 310, cpl: '₹350',  status: 'top' },
    ],
    bottomText: 'Turn intent signals into transparent, predictable conversions.'
  },
  // Index 5: Reports
  {
    title: 'Reports',
    subtitle: 'Data Audit & Attribution logs',
    metrics: [
      { label: 'Attribution Matches',  value: '99.2', unit: '%',    trend: '+0.8', up: true,  spark: [98.2,98.4,98.6,98.8,99.0,99.1,99.1,99.2,99.2,99.2] },
      { label: 'Decision Readiness',   value: '96',   unit: '%',    trend: '+4',   up: true,  spark: [91,92,93,93,94,95,95,96,96,96] },
      { label: 'Data Sync Latency',    value: '<10',  unit: 's',    trend: '-45s', up: true,  spark: [60,52,45,38,32,26,20,15,12,10] },
      { label: 'Reports Built',        value: '14',   unit: '',     trend: '+3',   up: true,  spark: [11,11,12,12,13,13,13,14,14,14] },
    ],
    funnel: [
      { stage: 'System Sync Checks', value: 12480, pct: 100,  color: '#f97316' },
      { stage: 'Attributed Matches', value: 12380, pct: 99.2, color: '#fb923c' },
      { stage: 'Pipeline Cleared',   value: 11890, pct: 95.2, color: '#fdba74' },
      { stage: 'Alerting Signals',   value: 280,   pct: 2.2,  color: '#fed7aa' },
      { stage: 'Executive Reports',  value: 12,    pct: 0.1,  color: '#ffedd5' },
    ],
    channels: [
      { channel: 'Executive Dashboard', intent: 99, leads: 10,  cpl: '₹0', status: 'top' },
      { channel: 'Channel Attribution', intent: 95, leads: 180, cpl: '₹0', status: 'top' },
      { channel: 'Sales Pipeline Sync', intent: 98, leads: 620, cpl: '₹0', status: 'top' },
      { channel: 'Marketing Campaign',  intent: 94, leads: 320, cpl: '₹0', status: 'top' },
      { channel: 'Data-Health Audit',   intent: 89, leads: 124, cpl: '₹0', status: 'good' },
    ],
    bottomText: 'Data readiness guarantees absolute reporting integrity.'
  }
]

function IntentBar({ value }: { value: number }) {
  const color = value >= 85 ? '#f97316' : value >= 75 ? '#fb923c' : '#fdba74'
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${value}%`, backgroundColor: color }} />
      </div>
      <span className="text-[10px] text-white/50">{value}</span>
    </div>
  )
}

export function DashboardMockup() {
  const [activeIndex, setActiveIndex] = useState(0)
  const current = dashboardData[activeIndex]

  return (
    <div className="w-full h-full flex flex-col font-mono text-white select-none overflow-hidden bg-[#0a0a0f]">
      {/* ── top bar ───────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#0d0d14]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex gap-1.5 flex-none">
            <div className="w-2 h-2 rounded-full bg-red-500/80" />
            <div className="w-2 h-2 rounded-full bg-yellow-400/80" />
            <div className="w-2 h-2 rounded-full bg-green-400/80" />
          </div>
          <span className="text-[10px] md:text-[11px] text-white/40 tracking-widest uppercase truncate">GeoDisha · Intelligence Command</span>
        </div>
        <div className="flex items-center gap-3 text-[9px] md:text-[10px] text-white/30 flex-none">
          <span className="hidden sm:inline">Live · May 2026</span>
          <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30 font-bold scale-90 md:scale-100">● LIVE</span>
        </div>
      </div>

      {/* ── body ──────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 gap-0 min-h-0 overflow-y-auto md:overflow-hidden">

        {/* sidebar - horizontal tabs on mobile, vertical sidebar on desktop */}
        <div className="flex-none md:col-span-2 border-b md:border-b-0 md:border-r border-white/10 bg-[#0d0d14] flex flex-row md:flex-col py-2 md:py-3 gap-1 px-3 md:px-2 z-10 overflow-x-auto md:overflow-x-visible scrollbar-none">
          {['Overview','Demand','Leads','Channels','Conversion','Reports'].map((item, i) => {
            const isActive = activeIndex === i
            return (
              <button
                key={item}
                onClick={() => setActiveIndex(i)}
                className={`text-[9px] md:text-[10px] px-2.5 py-1.5 md:py-2 rounded cursor-pointer text-left transition-all duration-200 outline-none whitespace-nowrap md:whitespace-normal flex-none ${
                  isActive 
                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30 shadow-[0_0_10px_rgba(249,115,22,0.15)] font-bold' 
                    : 'text-white/30 hover:text-white/60 hover:bg-white/5 border border-transparent'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>

        {/* main content */}
        <div className="flex-1 md:col-span-10 flex flex-col min-h-0 bg-[#09090e]">

          {/* metric cards row - grid-cols-2 on mobile, grid-cols-4 on desktop */}
          <div className="flex-none grid grid-cols-2 md:grid-cols-4 gap-px border-b border-white/10">
            <AnimatePresence mode="wait">
              {current.metrics.map((m, i) => (
                <motion.div
                  key={`${activeIndex}-${m.label}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="p-3 bg-[#0f0f18] border-r border-b md:border-b-0 border-white/10 last:border-r-0"
                >
                  <p className="text-[8px] md:text-[9px] text-white/40 mb-1 leading-tight truncate">{m.label}</p>
                  <div className="flex items-end justify-between gap-1">
                    <span className="text-base md:text-lg font-bold text-white leading-none">
                      {m.value}<span className="text-[9px] md:text-[10px] font-normal text-white/50">{m.unit}</span>
                    </span>
                    <span className={`text-[8px] md:text-[9px] font-medium ${m.up ? 'text-orange-400' : 'text-red-400'}`}>{m.trend}</span>
                  </div>
                  <svg viewBox={`0 0 120 36`} className="w-full h-5 md:h-6 mt-1.5" preserveAspectRatio="none">
                    <polyline
                      points={sparkPoints(m.spark)}
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* middle row - vertical flex stack on mobile, horizontal grid on desktop */}
          <div className="flex-1 flex flex-col md:grid md:grid-cols-5 gap-px min-h-0">

            {/* funnel */}
            <div className="p-4 bg-[#0f0f18] border-b md:border-b-0 md:border-r border-white/10 flex flex-col min-h-[170px] md:min-h-0 md:col-span-2">
              <p className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mb-3">Lead Lifecycle Funnel</p>
              <div className="flex-1 flex flex-col justify-center gap-1.5">
                <AnimatePresence mode="wait">
                  {current.funnel.map((f, i) => (
                    <motion.div
                      key={`${activeIndex}-${f.stage}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: i * 0.04, duration: 0.25 }}
                      className="flex items-center gap-2"
                    >
                      <div
                        className="h-4.5 rounded-sm flex items-center px-2 transition-all duration-500 min-w-0"
                        style={{ width: `${Math.max(f.pct, 12)}%`, backgroundColor: f.color + '33', borderLeft: `2px solid ${f.color}` }}
                      >
                        <span className="text-[7.5px] md:text-[8px] text-white/70 whitespace-nowrap overflow-hidden text-ellipsis">{f.stage}</span>
                      </div>
                      <span className="text-[8px] md:text-[9px] text-white/40 flex-none">{f.value.toLocaleString()}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              <p className="text-[7.5px] md:text-[9px] text-white/20 mt-2.5 pt-2 border-t border-white/10">No forced jumps. No assumption-based scoring.</p>
            </div>

            {/* channel table */}
            <div className="p-4 bg-[#0f0f18] flex flex-col min-h-[220px] md:min-h-0 md:col-span-3">
              <p className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest mb-3">Channel Intelligence</p>
              <div className="flex-1 overflow-x-auto">
                <table className="w-full text-[9px] md:text-[10px] min-w-[280px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-white/30 pb-2 font-normal">Channel</th>
                      <th className="text-left text-white/30 pb-2 font-normal">Intent Score</th>
                      <th className="text-right text-white/30 pb-2 font-normal">Leads</th>
                      <th className="text-right text-white/30 pb-2 font-normal">CPL</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence mode="wait">
                      {current.channels.map((row, i) => (
                        <motion.tr
                          key={`${activeIndex}-${row.channel}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: i * 0.03, duration: 0.2 }}
                          className="border-b border-white/5"
                        >
                          <td className="py-1.5 text-white/70 pr-2 max-w-[90px] truncate">
                            <div className="flex items-center gap-1.5 truncate">
                              {row.status === 'top' && <span className="w-1 h-1 rounded-full bg-orange-400 flex-none" />}
                              {row.channel}
                            </div>
                          </td>
                          <td className="py-1.5 pr-2"><IntentBar value={row.intent} /></td>
                          <td className="py-1.5 text-right text-orange-300 font-bold">{row.leads}</td>
                          <td className="py-1.5 text-right text-white/50">{row.cpl}</td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
              <p className="text-[7.5px] md:text-[9px] text-white/20 mt-2.5 pt-2 border-t border-white/10 truncate">{current.bottomText}</p>
            </div>
          </div>

          {/* bottom bar - hide list on small viewports, center single note */}
          <div className="flex-none flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-[#0d0d14]">
            <div className="hidden md:flex items-center gap-4">
              {['Data → Intelligence', 'Intelligence → Strategy', 'Strategy → Execution', 'Execution → Outcomes'].map((step, i) => (
                <div key={step} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" style={{ opacity: 1 - i * 0.2 }} />
                  <span className="text-[9px] text-white/30">{step}</span>
                </div>
              ))}
            </div>
            <span className="text-[8.5px] md:text-[9px] text-orange-400/60 font-bold mx-auto md:mx-0">Analytics-First · Intelligence-Led</span>
          </div>
        </div>
      </div>
    </div>
  )
}

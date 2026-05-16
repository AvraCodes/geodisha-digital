'use client'

import { motion } from 'framer-motion'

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

const funnelData = [
  { stage: 'Anonymous Visitor', value: 12480, pct: 100, color: '#f97316' },
  { stage: 'Known Lead',        value: 4130,  pct: 33,  color: '#fb923c' },
  { stage: 'Engaged Lead',      value: 1860,  pct: 15,  color: '#fdba74' },
  { stage: 'Sales-Ready',       value: 622,   pct: 5,   color: '#fed7aa' },
  { stage: 'Customer',          value: 186,   pct: 1.5, color: '#ffedd5' },
]

const metricsData = [
  { label: 'Demand Intelligence Score',  value: '94',  unit: '/100', trend: '+12', up: true,  spark: [60,65,63,71,75,78,82,88,91,94] },
  { label: 'Qualified Lead Conversion',  value: '4.8', unit: '%',    trend: '+0.9', up: true,  spark: [2.8,3,3.2,3.5,3.6,3.9,4.1,4.4,4.6,4.8] },
  { label: 'Cost Per Qualified Lead',    value: '₹680',unit: '',     trend: '-14%', up: true,  spark: [920,890,860,820,790,780,760,730,710,680] },
  { label: 'Avg. Intent-to-Conversion',  value: '11',  unit: ' days',trend: '-4',   up: true,  spark: [18,17,16,16,15,14,14,13,12,11] },
]

const channelRows = [
  { channel: 'Organic Search',    intent: 92, leads: 380, cpl: '₹0',   status: 'top' },
  { channel: 'Paid Search',       intent: 84, leads: 210, cpl: '₹820', status: 'good' },
  { channel: 'Social (LinkedIn)',  intent: 71, leads: 155, cpl: '₹940', status: 'good' },
  { channel: 'Email Automation',  intent: 88, leads: 190, cpl: '₹120', status: 'top' },
  { channel: 'WhatsApp Sequence', intent: 79, leads: 140, cpl: '₹200', status: 'good' },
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
  return (
    <div className="w-full h-full flex flex-col font-mono text-white select-none overflow-hidden">
      {/* ── top bar ───────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-4 py-2 border-b border-white/10 bg-[#0d0d14]">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="text-[11px] text-white/40 tracking-widest uppercase">GeoDisha · Intelligence Command</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-white/30">
          <span>Live · May 2026</span>
          <span className="px-2 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">● LIVE</span>
        </div>
      </div>

      {/* ── body ──────────────────────────────────────────────── */}
      <div className="flex-1 grid grid-cols-12 gap-0 min-h-0">

        {/* sidebar */}
        <div className="col-span-2 border-r border-white/10 bg-[#0d0d14] flex flex-col py-3 gap-1 px-2">
          {['Overview','Demand','Leads','Channels','Conversion','Reports'].map((item, i) => (
            <div
              key={item}
              className={`text-[10px] px-2 py-1.5 rounded cursor-pointer transition-colors ${i === 0 ? 'bg-orange-500/20 text-orange-400' : 'text-white/30 hover:text-white/60'}`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* main content */}
        <div className="col-span-10 flex flex-col min-h-0 overflow-hidden">

          {/* metric cards row */}
          <div className="flex-none grid grid-cols-4 gap-px border-b border-white/10">
            {metricsData.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="p-3 bg-[#0f0f18] border-r border-white/10 last:border-r-0"
              >
                <p className="text-[9px] text-white/40 mb-1 leading-tight">{m.label}</p>
                <div className="flex items-end justify-between">
                  <span className="text-lg font-bold text-white leading-none">
                    {m.value}<span className="text-[10px] font-normal text-white/50">{m.unit}</span>
                  </span>
                  <span className={`text-[9px] font-medium ${m.up ? 'text-orange-400' : 'text-red-400'}`}>{m.trend}</span>
                </div>
                <svg viewBox={`0 0 120 36`} className="w-full h-6 mt-1" preserveAspectRatio="none">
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
          </div>

          {/* middle row */}
          <div className="flex-1 grid grid-cols-5 gap-px min-h-0">

            {/* funnel */}
            <div className="col-span-2 p-4 bg-[#0f0f18] border-r border-white/10 flex flex-col min-h-0">
              <p className="text-[10px] text-white/40 uppercase tracking-widest mb-3">Lead Lifecycle Funnel</p>
              <div className="flex-1 flex flex-col justify-center gap-2">
                {funnelData.map((f, i) => (
                  <motion.div
                    key={f.stage}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.07 }}
                    className="flex items-center gap-2"
                  >
                    <div
                      className="h-5 rounded-sm flex items-center px-2 transition-all"
                      style={{ width: `${Math.max(f.pct, 8)}%`, backgroundColor: f.color + '33', borderLeft: `2px solid ${f.color}` }}
                    >
                      <span className="text-[8px] text-white/70 whitespace-nowrap overflow-hidden">{f.stage}</span>
                    </div>
                    <span className="text-[9px] text-white/40 flex-none">{f.value.toLocaleString()}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-[9px] text-white/20 mt-2 pt-2 border-t border-white/10">No forced jumps. No assumption-based scoring.</p>
            </div>

            {/* channel table */}
            <div className="col-span-3 p-4 bg-[#0f0f18] flex flex-col min-h-0">
              <p className="text-[10px] text-white/40 uppercase tracking-widest mb-3">Channel Intelligence</p>
              <div className="flex-1 overflow-hidden">
                <table className="w-full text-[10px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left text-white/30 pb-2 font-normal">Channel</th>
                      <th className="text-left text-white/30 pb-2 font-normal">Intent Score</th>
                      <th className="text-right text-white/30 pb-2 font-normal">Leads</th>
                      <th className="text-right text-white/30 pb-2 font-normal">CPL</th>
                    </tr>
                  </thead>
                  <tbody>
                    {channelRows.map((row, i) => (
                      <motion.tr
                        key={row.channel}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.06 }}
                        className="border-b border-white/5"
                      >
                        <td className="py-1.5 text-white/70 pr-3">
                          <div className="flex items-center gap-1.5">
                            {row.status === 'top' && <span className="w-1 h-1 rounded-full bg-orange-400 flex-none" />}
                            {row.channel}
                          </div>
                        </td>
                        <td className="py-1.5 pr-3"><IntentBar value={row.intent} /></td>
                        <td className="py-1.5 text-right text-orange-300">{row.leads}</td>
                        <td className="py-1.5 text-right text-white/50">{row.cpl}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[9px] text-white/20 mt-2 pt-2 border-t border-white/10">No channel is scaled without evidence.</p>
            </div>
          </div>

          {/* bottom bar */}
          <div className="flex-none flex items-center justify-between px-4 py-2 border-t border-white/10 bg-[#0d0d14]">
            <div className="flex items-center gap-4">
              {['Data → Intelligence', 'Intelligence → Strategy', 'Strategy → Execution', 'Execution → Outcomes'].map((step, i) => (
                <div key={step} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" style={{ opacity: 1 - i * 0.2 }} />
                  <span className="text-[9px] text-white/30">{step}</span>
                </div>
              ))}
            </div>
            <span className="text-[9px] text-orange-400/60">Analytics-First · Intelligence-Led</span>
          </div>
        </div>
      </div>
    </div>
  )
}

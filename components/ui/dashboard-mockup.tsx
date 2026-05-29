'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart2, 
  TrendingUp, 
  PieChart, 
  Calendar, 
  DollarSign, 
  Users, 
  Target, 
  Bell, 
  Search, 
  AlertTriangle, 
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

// Sparkline helper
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

export function DashboardMockup() {
  const [activeIndex, setActiveIndex] = useState(0) // 0: Overview, 1: Reports, 2: Forecast, 3: Leads, 4: Channels, 5: Attribution
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null)
  const [hoveredDonut, setHoveredDonut] = useState<string | null>(null)

  const tabs = ['Overview', 'Reports', 'Forecast', 'Leads', 'Channels', 'Attribution']

  // Donut data for Reports
  const donutSlices = [
    { label: 'Direct', pct: 35, val: '88.0', offset: '0', color: '#00b4d8', count: '1,445' },
    { label: 'Referral', pct: 25, val: '62.8', offset: '-88.0', color: '#2ec4b6', count: '1,032' },
    { label: 'Organic', pct: 20, val: '50.3', offset: '-150.8', color: '#ff9f1c', count: '826' },
    { label: 'Paid Ads', pct: 15, val: '37.7', offset: '-201.1', color: '#e71d36', count: '620' },
    { label: 'Social', pct: 5, val: '12.6', offset: '-238.8', color: '#9b5de5', count: '207' },
  ]

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  // Overview line points
  const overviewRevenueData = [180, 200, 230, 280, 200, 310, 370, 400, 430, 450, 490, 540]
  const overviewTargetData = [170, 180, 190, 210, 240, 270, 300, 330, 360, 380, 400, 420]

  // Reports line points
  const reportsConversionData = [11, 15, 13, 19, 17, 23, 27, 29, 26, 31, 33, 37]

  // Forecast line points
  const forecastActualData = [180, 210, 230, 250, 240, 280, 310] // Jan to Jul
  const forecastPredictData = [180, 210, 230, 250, 260, 290, 310, 330, 350, 360, 400, 430]
  const forecastTargetData = [200, 210, 220, 235, 240, 255, 270, 290, 310, 330, 350, 370]

  return (
    <div className="w-full h-full flex flex-col font-mono text-white select-none overflow-hidden bg-[#07070a]">
      {/* ── Top Bar ───────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-4 py-2 sm:py-3 border-b border-white/5 bg-[#0b0b12]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex gap-1.5 flex-none">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="text-[10px] sm:text-xs text-white/50 tracking-widest uppercase truncate font-semibold">GeoDisha · Platform Command Center</span>
        </div>
        
        {/* Search Bar matching screenshot */}
        <div className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 w-52">
          <Search className="w-3.5 h-3.5 text-white/30" />
          <span className="text-[10px] text-white/30">Search metrics...</span>
        </div>

        <div className="flex items-center gap-3 text-[10px] sm:text-xs text-white/40 flex-none">
          <div className="relative">
            <Bell className="w-4 h-4 text-white/50 cursor-pointer hover:text-white transition-colors" />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </div>
          <div className="w-6 h-6 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center text-[10px]">
            JD
          </div>
        </div>
      </div>

      {/* ── Main Container ──────────────────────────────────────── */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 gap-0 min-h-0 overflow-y-auto md:overflow-hidden">
        
        {/* Sidebar Tabs */}
        <div className="flex-none md:col-span-2 border-b md:border-b-0 md:border-r border-white/5 bg-[#0b0b12] flex flex-row md:flex-col py-2 md:py-4 gap-1 px-3 md:px-2 z-10 overflow-x-auto md:overflow-x-visible scrollbar-none">
          {tabs.map((item, i) => {
            const isActive = activeIndex === i
            return (
              <button
                key={item}
                onClick={() => setActiveIndex(i)}
                onMouseEnter={() => setActiveIndex(i)}
                className={`text-[9px] md:text-[11px] px-3 py-2 rounded-lg cursor-pointer text-left transition-all duration-200 outline-none whitespace-nowrap md:whitespace-normal flex items-center gap-2 ${
                  isActive 
                    ? 'bg-orange-500 text-black font-bold shadow-[0_4px_15px_rgba(249,115,22,0.25)]' 
                    : 'text-white/40 hover:text-white/70 hover:bg-white/5'
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-black' : 'bg-orange-500/50'}`} />
                {item}
              </button>
            )
          })}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 md:col-span-10 flex flex-col min-h-0 bg-[#07070a] p-4 sm:p-5 overflow-y-auto md:overflow-y-auto scrollbar-thin">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              
              {/* Header Title */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white tracking-wide">
                    {activeIndex === 0 && 'Performance Overview'}
                    {activeIndex === 1 && 'Analytics Reports'}
                    {activeIndex === 2 && 'Admissions & Revenue Forecast'}
                    {activeIndex > 2 && `${tabs[activeIndex]} Workspace`}
                  </h2>
                  <p className="text-[10px] sm:text-xs text-white/40">
                    Real-time monitoring · Last 30 days
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-lg text-[9px] sm:text-[10px] text-white/60">
                  <Calendar className="w-3.5 h-3.5 text-orange-400" />
                  Last 30 days
                </div>
              </div>

              {/* VIEW 0: OVERVIEW (Screenshot 3 Matching) */}
              {activeIndex === 0 && (
                <>
                  {/* Top Metrics Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Total Revenue', value: '$2.4M', trend: '+12.5%', up: true, icon: DollarSign, color: 'text-cyan-400' },
                      { label: 'Conversion Rate', value: '24.8%', trend: '+3.2%', up: true, icon: TrendingUp, color: 'text-green-400' },
                      { label: 'Active Deals', value: '147', trend: '-5', up: false, icon: Target, color: 'text-red-400' },
                      { label: 'New Leads', value: '892', trend: '+18.3%', up: true, icon: Users, color: 'text-purple-400' },
                    ].map((card, i) => (
                      <div key={i} className="bg-[#0f0f18]/80 border border-white/5 rounded-xl p-3.5 relative overflow-hidden group hover:border-orange-500/20 transition-all">
                        <div className="flex justify-between items-start">
                          <p className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-wider">{card.label}</p>
                          <div className={`p-1.5 rounded-lg bg-white/5 ${card.color}`}>
                            <card.icon className="w-4 h-4" />
                          </div>
                        </div>
                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-xl sm:text-2xl font-bold text-white">{card.value}</span>
                          <span className={`text-[10px] font-bold flex items-center ${card.up ? 'text-green-400' : 'text-red-400'}`}>
                            {card.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {card.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Main Overview Body split (Left: Double line chart, Right: vertical stages) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left: Revenue Trend */}
                    <div className="lg:col-span-8 bg-[#0f0f18]/80 border border-white/5 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="text-sm font-bold text-white">Revenue Trend</h3>
                          <p className="text-[9px] text-white/40">Monthly performance vs target</p>
                        </div>
                        <div className="flex items-center gap-3 text-[9px]">
                          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Revenue</span>
                          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" /> Target</span>
                        </div>
                      </div>

                      {/* SVG Revenue Line Chart */}
                      <div className="relative h-48 w-full">
                        <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="blueGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#00b4d8" stopOpacity="0.15" />
                              <stop offset="100%" stopColor="#00b4d8" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Grid Lines */}
                          {[0, 50, 100, 150, 200].map((y) => (
                            <line key={y} x1="30" y1={y === 200 ? 190 : y + 10} x2="470" y2={y === 200 ? 190 : y + 10} stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="4 4" />
                          ))}

                          {/* Blue Area Fill under Revenue */}
                          <path
                            d="M30,190 L30,150 L70,140 L110,130 L150,110 L190,140 L230,100 L270,80 L310,70 L350,60 L390,55 L430,45 L470,35 L470,190 Z"
                            fill="url(#blueGlow)"
                          />

                          {/* Target dashed line in green */}
                          <path
                            d="M30,155 L70,150 L110,145 L150,135 L190,125 L230,115 L270,105 L310,95 L350,85 L390,80 L430,75 L470,70"
                            fill="none"
                            stroke="#2ec4b6"
                            strokeWidth="1.5"
                          />

                          {/* Revenue line in blue */}
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            d="M30,150 L70,140 L110,130 L150,110 L190,140 L230,100 L270,80 L310,70 L350,60 L390,55 L430,45 L470,35"
                            fill="none"
                            stroke="#00b4d8"
                            strokeWidth="2.5"
                          />

                          {/* Data point hover circle overlays */}
                          {months.map((_, i) => {
                            const x = 30 + i * 40
                            const y = [150, 140, 130, 110, 140, 100, 80, 70, 60, 55, 45, 35][i]
                            return (
                              <g key={i}>
                                <circle
                                  cx={x}
                                  cy={y}
                                  r="4"
                                  fill="#00b4d8"
                                  className={`transition-all duration-200 cursor-pointer ${hoveredMonth === i ? 'r-6 fill-white stroke-cyan-400 stroke-2' : ''}`}
                                  onMouseEnter={() => setHoveredMonth(i)}
                                  onMouseLeave={() => setHoveredMonth(null)}
                                />
                              </g>
                            )
                          })}
                        </svg>

                        {/* Tooltip Overlay */}
                        {hoveredMonth !== null && (
                          <div 
                            className="absolute bg-black/90 border border-white/10 rounded-lg p-2 text-[10px] shadow-xl pointer-events-none"
                            style={{ 
                              left: `${25 + hoveredMonth * 7.5}%`, 
                              top: `${[150, 140, 130, 110, 140, 100, 80, 70, 60, 55, 45, 35][hoveredMonth] - 50}px` 
                            }}
                          >
                            <p className="font-bold text-orange-400">{months[hoveredMonth]}</p>
                            <p className="text-white">Rev: ${[180, 200, 230, 280, 200, 310, 370, 400, 430, 450, 490, 540][hoveredMonth]}K</p>
                            <p className="text-zinc-500">Tgt: ${[170, 180, 190, 210, 240, 270, 300, 330, 360, 380, 400, 420][hoveredMonth]}K</p>
                          </div>
                        )}
                      </div>

                      {/* X Axis Labels */}
                      <div className="flex justify-between px-3 text-[9px] text-white/30 pt-2 border-t border-white/5">
                        {months.map((m) => <span key={m}>{m}</span>)}
                      </div>
                    </div>

                    {/* Right: Pipeline Stages progress list */}
                    <div className="lg:col-span-4 bg-[#0f0f18]/80 border border-white/5 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-white">Pipeline Stages</h3>
                        <p className="text-[9px] text-white/40">Distribution by stage</p>
                      </div>

                      <div className="space-y-4 my-4">
                        {[
                          { stage: 'Lead', count: 892, pct: 45, color: 'bg-cyan-500' },
                          { stage: 'Qualified', count: 556, pct: 28, color: 'bg-green-500' },
                          { stage: 'Proposal', count: 357, pct: 18, color: 'bg-orange-500' },
                          { stage: 'Negotiation', count: 179, pct: 9, color: 'bg-lime-500' },
                        ].map((stage, i) => (
                          <div key={i} className="space-y-1.5">
                            <div className="flex justify-between text-[10px]">
                              <span className="text-white/60 font-semibold">{stage.stage}</span>
                              <span className="text-white font-bold">{stage.count} <span className="text-white/40 font-normal">({stage.pct}%)</span></span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden">
                              <motion.div
                                initial={{ width: '0%' }}
                                animate={{ width: `${stage.pct}%` }}
                                transition={{ duration: 1.2, delay: i * 0.1 }}
                                className={`h-full rounded-full ${stage.color}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-white/5 flex justify-between items-baseline">
                        <span className="text-[10px] text-white/30">Total Pipeline Value</span>
                        <span className="text-base font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                          $4.8M
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* VIEW 1: REPORTS (Screenshot 1 Matching) */}
              {activeIndex === 1 && (
                <>
                  {/* Top Reports Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Sales Summary', desc: 'Monthly revenue and deal metrics', icon: BarChart2, color: 'text-cyan-400' },
                      { label: 'Conversion Rates', desc: 'Funnel performance analysis', icon: TrendingUp, color: 'text-green-400' },
                      { label: 'Lead Sources', desc: 'Channel attribution breakdown', icon: PieChart, color: 'text-orange-400' },
                      { label: 'Forecast', desc: 'Revenue predictions & targets', icon: Calendar, color: 'text-purple-400' },
                    ].map((card, i) => (
                      <div key={i} className="bg-[#0f0f18]/80 border border-white/5 rounded-xl p-3.5 hover:border-orange-500/20 transition-all cursor-pointer flex flex-col justify-between group">
                        <div>
                          <div className={`p-2 rounded-lg bg-white/5 w-9 h-9 flex items-center justify-center ${card.color}`}>
                            <card.icon className="w-5 h-5" />
                          </div>
                          <h4 className="mt-3 text-xs sm:text-sm font-bold text-white group-hover:text-orange-400 transition-colors">{card.label}</h4>
                          <p className="text-[9px] sm:text-[10px] text-white/40 leading-tight mt-1">{card.desc}</p>
                        </div>
                        <span className="text-[9px] text-orange-500 font-bold mt-4 flex items-center gap-1">
                          View Report <span className="transition-transform group-hover:translate-x-0.5">→</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Body widgets (Left: Conversion trend wave, Right: Donut leads) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    
                    {/* Left: Conversion Rate Trend (Wave Chart) */}
                    <div className="lg:col-span-7 bg-[#0f0f18]/80 border border-white/5 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="text-sm font-bold text-white">Conversion Rate Trend</h3>
                          <p className="text-[9px] text-white/40">Monthly lead to deal conversion</p>
                        </div>
                        <span className="text-[9px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full font-bold">
                          +111% YoY
                        </span>
                      </div>

                      {/* SVG Grid and smooth green wave */}
                      <div className="relative h-44 w-full">
                        <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="greenGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#2ec4b6" stopOpacity="0.2" />
                              <stop offset="100%" stopColor="#2ec4b6" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Grid Lines (0%, 10%, 20%, 30%, 40%) */}
                          {[0, 40, 80, 120, 160].map((val) => (
                            <line key={val} x1="30" y1={val === 160 ? 150 : val + 10} x2="470" y2={val === 160 ? 150 : val + 10} stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3 3" />
                          ))}

                          {/* Filled area */}
                          <path
                            d="M30,150 L30,136 L70,120 L110,128 L150,104 L190,112 L230,88 L270,72 L310,64 L350,76 L390,56 L430,48 L470,32 L470,150 Z"
                            fill="url(#greenGlow)"
                          />

                          {/* Smooth green wave line */}
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            d="M30,136 L70,120 L110,128 L150,104 L190,112 L230,88 L270,72 L310,64 L350,76 L390,56 L430,48 L470,32"
                            fill="none"
                            stroke="#2ec4b6"
                            strokeWidth="2.5"
                          />

                          {/* Hover circles */}
                          {months.map((_, i) => {
                            const x = 30 + i * 40
                            const y = [136, 120, 128, 104, 112, 88, 72, 64, 76, 56, 48, 32][i]
                            return (
                              <circle
                                key={i}
                                cx={x}
                                cy={y}
                                r="4"
                                fill="#2ec4b6"
                                className="hover:r-6 hover:fill-white cursor-pointer transition-all"
                              />
                            )
                          })}
                        </svg>
                      </div>

                      {/* X Axis Labels */}
                      <div className="flex justify-between px-3 text-[9px] text-white/30 pt-2 border-t border-white/5">
                        {months.map((m) => <span key={m}>{m}</span>)}
                      </div>
                    </div>

                    {/* Right: Lead Sources (Donut Chart matching Screenshot 1) */}
                    <div className="lg:col-span-5 bg-[#0f0f18]/80 border border-white/5 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-white">Lead Sources</h3>
                        <p className="text-[9px] text-white/40">Where your leads come from</p>
                      </div>

                      <div className="flex flex-row items-center gap-6 my-4">
                        
                        {/* Interactive SVG Donut */}
                        <div className="relative w-32 h-32 flex-none">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="10" />
                            
                            {donutSlices.map((slice, i) => {
                              const isHovered = hoveredDonut === slice.label
                              return (
                                <circle
                                  key={i}
                                  cx="50"
                                  cy="50"
                                  r="40"
                                  fill="transparent"
                                  stroke={slice.color}
                                  strokeWidth={isHovered ? 12 : 10}
                                  strokeDasharray={`${slice.val} 251.3`}
                                  strokeDashoffset={slice.offset}
                                  className="transition-all duration-200 cursor-pointer"
                                  onMouseEnter={() => setHoveredDonut(slice.label)}
                                  onMouseLeave={() => setHoveredDonut(null)}
                                />
                              )
                            })}
                          </svg>

                          {/* Hollow center text */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-[10px] text-white/40 uppercase">
                              {hoveredDonut || 'Total'}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-white">
                              {hoveredDonut 
                                ? `${donutSlices.find(s => s.label === hoveredDonut)?.pct}%` 
                                : '4,130'}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Legend List */}
                        <div className="flex-1 space-y-1.5">
                          {donutSlices.map((slice, i) => {
                            const isHovered = hoveredDonut === slice.label
                            return (
                              <div
                                key={i}
                                className={`flex items-center justify-between p-1 rounded-md transition-colors cursor-pointer ${isHovered ? 'bg-white/5' : ''}`}
                                onMouseEnter={() => setHoveredDonut(slice.label)}
                                onMouseLeave={() => setHoveredDonut(null)}
                              >
                                <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px]">
                                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: slice.color }} />
                                  <span className="text-white/60 font-medium">{slice.label}</span>
                                </div>
                                <div className="text-[10px] text-right font-mono">
                                  <span className="text-white font-bold">{slice.pct}%</span>
                                  <span className="text-[8px] text-white/30 block sm:inline sm:ml-1">({slice.count})</span>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* VIEW 2: FORECAST (Screenshot 2 Matching) */}
              {activeIndex === 2 && (
                <>
                  {/* Top Forecast Metrics */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Q2 Forecast', value: '$2.1M', sub: 'Target: $1.8M', trend: '+17%', color: 'text-green-400', icon: Target },
                      { label: 'Forecast Accuracy', value: '94%', sub: 'Last 6 months avg', trend: '+2.3%', color: 'text-cyan-400', icon: CheckCircle },
                      { label: 'Pipeline Coverage', value: '3.2x', sub: 'vs quota limit', trend: '+0.4x', color: 'text-green-400', icon: TrendingUp },
                      { label: 'At-Risk Revenue', value: '$395K', sub: '3 deals flagged', trend: '-12%', color: 'text-red-400', icon: AlertTriangle },
                    ].map((card, i) => (
                      <div key={i} className="bg-[#0f0f18]/80 border border-white/5 rounded-xl p-3.5 flex flex-col justify-between hover:border-orange-500/20 transition-all">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[9px] sm:text-[10px] text-white/40 uppercase tracking-wider">{card.label}</p>
                            <span className="text-xl sm:text-2xl font-bold text-white block mt-1.5">{card.value}</span>
                          </div>
                          <div className={`p-1.5 rounded-lg bg-white/5 ${card.color}`}>
                            <card.icon className="w-4.5 h-4.5" />
                          </div>
                        </div>
                        <div className="mt-3 flex justify-between items-baseline text-[9px] border-t border-white/5 pt-2">
                          <span className="text-white/40">{card.sub}</span>
                          <span className={`font-bold px-1 py-0.5 rounded ${i === 3 ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                            {card.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom: Large Forecast triple line chart */}
                  <div className="bg-[#0f0f18]/80 border border-white/5 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-sm font-bold text-white">Revenue Forecast vs Actual</h3>
                        <p className="text-[9px] text-white/40">Tracking live projection alignment</p>
                      </div>
                      <div className="flex items-center gap-3 text-[9px]">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Actual</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyan-400" /> Forecast</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-1 border-t border-dashed border-white/50" /> Target</span>
                      </div>
                    </div>

                    <div className="relative h-48 w-full">
                      <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                        {/* Grid lines */}
                        {[0, 50, 100, 150, 200].map((y) => (
                          <line key={y} x1="30" y1={y === 200 ? 190 : y + 10} x2="470" y2={y === 200 ? 190 : y + 10} stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3 3" />
                        ))}

                        {/* Dashed Target line in grey */}
                        <path
                          d="M30,150 L70,145 L110,142 L150,142 L190,138 L230,135 L270,130 L310,128 L350,128 L390,120 L430,115 L470,110"
                          fill="none"
                          stroke="rgba(255,255,255,0.3)"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />

                        {/* Forecast line in blue */}
                        <path
                          d="M30,160 L70,150 L110,142 L150,138 L190,135 L230,128 L270,120 L310,115 L350,110 L390,108 L430,98 L470,88"
                          fill="none"
                          stroke="#00b4d8"
                          strokeWidth="1.5"
                        />

                        {/* Actual line in green (Jan to Jul) */}
                        <motion.path
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                          d="M30,155 L70,145 L110,140 L150,135 L190,142 L230,128 L270,118"
                          fill="none"
                          stroke="#2ec4b6"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>

                    {/* X Axis Labels */}
                    <div className="flex justify-between px-3 text-[9px] text-white/30 pt-2 border-t border-white/5">
                      {months.map((m) => <span key={m}>{m}</span>)}
                    </div>
                  </div>
                </>
              )}

              {/* VIEW 3+: STANDARD MOCKUP VIEWS FOR SUB-TABS */}
              {activeIndex > 2 && (
                <div className="bg-[#0f0f18]/80 border border-white/5 rounded-xl p-6 flex flex-col justify-center items-center min-h-[300px] text-center">
                  <div className="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-orange-400 animate-pulse" />
                  </div>
                  <h3 className="text-base font-bold text-white">Dummy Data Analytics Panel</h3>
                  <p className="text-xs text-white/40 max-w-sm mt-2 font-light">
                    This detailed dashboard is placeholder telemetry built to consolidate active cohort parameters for the {tabs[activeIndex]} channel.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Bottom Bar ────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-4 py-2 border-t border-white/5 bg-[#0b0b12] text-[9px] text-white/30">
        <div className="hidden md:flex items-center gap-4">
          {['Data → Capture', 'Telemetry → Intent', 'Spike → CRM Sync', 'Outcomes → Attributed'].map((step, i) => (
            <div key={step} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500" style={{ opacity: 1 - i * 0.2 }} />
              <span>{step}</span>
            </div>
          ))}
        </div>
        <span className="text-orange-500/60 font-bold mx-auto md:mx-0 uppercase tracking-widest font-mono">Decision Intelligence Enabled</span>
      </div>
    </div>
  )
}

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

  // Donut data for Reports (Orangish Light Mode palette)
  const donutSlices = [
    { label: 'Direct', pct: 35, val: '88.0', offset: '0', color: '#ea580c', count: '1,445' },     // Deep Orange
    { label: 'Referral', pct: 25, val: '62.8', offset: '-88.0', color: '#f97316', count: '1,032' },  // Brand Orange
    { label: 'Organic', pct: 20, val: '50.3', offset: '-150.8', color: '#fb923c', count: '826' },   // Light Orange
    { label: 'Paid Ads', pct: 15, val: '37.7', offset: '-201.1', color: '#f59e0b', count: '620' },   // Amber
    { label: 'Social', pct: 5, val: '12.6', offset: '-238.8', color: '#eab308', count: '207' },      // Warm Yellow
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
    <div className="w-full h-full flex flex-col font-mono text-zinc-800 select-none overflow-hidden bg-[#fafaf7] shadow-[inset_0_0_40px_rgba(249,115,22,0.02)]">
      {/* ── Top Bar ───────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-4 py-2 sm:py-3 border-b border-zinc-200 bg-[#f4f4ec]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex gap-1.5 flex-none">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <span className="text-[10px] sm:text-xs text-zinc-500 tracking-widest uppercase truncate font-bold">GeoDisha · Platform Command Center</span>
        </div>
        
        {/* Search Bar matching screenshot */}
        <div className="hidden md:flex items-center gap-2 bg-white border border-zinc-200 rounded-lg px-2.5 py-1 w-52">
          <Search className="w-3.5 h-3.5 text-zinc-400" />
          <span className="text-[10px] text-zinc-400">Search metrics...</span>
        </div>

        <div className="flex items-center gap-3 text-[10px] sm:text-xs text-zinc-500 flex-none">
          <div className="relative">
            <Bell className="w-4 h-4 text-zinc-500 cursor-pointer hover:text-orange-500 transition-colors" />
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-orange-500 rounded-full" />
          </div>
          <div className="w-6 h-6 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-[10px] shadow-sm">
            JD
          </div>
        </div>
      </div>

      {/* ── Main Container ──────────────────────────────────────── */}
      <div className="flex-1 flex flex-col md:grid md:grid-cols-12 gap-0 min-h-0 overflow-hidden">
        
        {/* Sidebar Tabs */}
        <div 
          data-lenis-prevent
          className="flex-none md:col-span-2 border-b md:border-b-0 md:border-r border-zinc-200 bg-[#f4f4ec] flex flex-row md:flex-col py-2 md:py-4 gap-1 px-3 md:px-2 z-10 overflow-x-auto md:overflow-x-visible scrollbar-none"
        >
          {tabs.map((item, i) => {
            const isActive = activeIndex === i
            return (
              <button
                key={item}
                onClick={() => setActiveIndex(i)}
                onMouseEnter={() => setActiveIndex(i)}
                className={`text-[9px] md:text-[11px] px-3 py-2 rounded-lg cursor-pointer text-left transition-all duration-200 outline-none whitespace-nowrap md:whitespace-normal flex items-center gap-2 ${
                  isActive 
                    ? 'bg-orange-500 text-white font-bold shadow-[0_4px_12px_rgba(249,115,22,0.18)]' 
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/50'
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-orange-500/50'}`} />
                {item}
              </button>
            )
          })}
        </div>

        {/* Main Content Area */}
        <div 
          data-lenis-prevent
          className="flex-1 md:col-span-10 flex flex-col min-h-0 bg-[#fafaf7] p-4 sm:p-5 overflow-y-auto md:overflow-y-auto scrollbar-thin overscroll-contain"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          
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
                  <h2 className="text-lg sm:text-xl font-bold text-zinc-900 tracking-wide">
                    {activeIndex === 0 && 'Performance Overview'}
                    {activeIndex === 1 && 'Analytics Reports'}
                    {activeIndex === 2 && 'Admissions & Revenue Forecast'}
                    {activeIndex > 2 && `${tabs[activeIndex]} Workspace`}
                  </h2>
                  <p className="text-[10px] sm:text-xs text-zinc-500">
                    Real-time monitoring · Last 30 days
                  </p>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-zinc-200 px-2.5 py-1.5 rounded-lg text-[9px] sm:text-[10px] text-zinc-700 shadow-sm">
                  <Calendar className="w-3.5 h-3.5 text-orange-500" />
                  Last 30 days
                </div>
              </div>

              {/* VIEW 0: OVERVIEW */}
              {activeIndex === 0 && (
                <>
                  {/* Top Metrics Row */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Total Revenue', value: '$2.4M', trend: '+12.5%', up: true, icon: DollarSign, color: 'text-orange-600' },
                      { label: 'Conversion Rate', value: '24.8%', trend: '+3.2%', up: true, icon: TrendingUp, color: 'text-orange-500' },
                      { label: 'Active Deals', value: '147', trend: '-5', up: false, icon: Target, color: 'text-amber-700' },
                      { label: 'New Leads', value: '892', trend: '+18.3%', up: true, icon: Users, color: 'text-amber-500' },
                    ].map((card, i) => (
                      <div key={i} className="bg-white border border-zinc-200/80 rounded-xl p-3.5 relative overflow-hidden group hover:border-orange-500/30 transition-all shadow-[0_2px_8px_rgba(249,115,22,0.02)]">
                        <div className="flex justify-between items-start">
                          <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-wider">{card.label}</p>
                          <div className={`p-1.5 rounded-lg bg-orange-500/10 ${card.color}`}>
                            <card.icon className="w-4 h-4" />
                          </div>
                        </div>
                        <div className="mt-3 flex items-baseline gap-2">
                          <span className="text-xl sm:text-2xl font-bold text-zinc-950">{card.value}</span>
                          <span className={`text-[10px] font-bold flex items-center ${card.up ? 'text-green-600' : 'text-red-500'}`}>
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
                    <div className="lg:col-span-8 bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="text-sm font-bold text-zinc-900">Revenue Trend</h3>
                          <p className="text-[9px] text-zinc-400">Monthly performance vs target</p>
                        </div>
                        <div className="flex items-center gap-3 text-[9px] text-zinc-600 font-bold">
                          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" /> Revenue</span>
                          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-700" /> Target</span>
                        </div>
                      </div>

                      {/* SVG Revenue Line Chart */}
                      <div className="relative h-48 w-full">
                        <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="orangeGlow" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#f97316" stopOpacity="0.12" />
                              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Grid Lines */}
                          {[0, 50, 100, 150, 200].map((y) => (
                            <line key={y} x1="30" y1={y === 200 ? 190 : y + 10} x2="470" y2={y === 200 ? 190 : y + 10} stroke="rgba(249,115,22,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                          ))}

                          {/* Orange Area Fill under Revenue */}
                          <path
                            d="M30,190 L30,150 L70,140 L110,130 L150,110 L190,140 L230,100 L270,80 L310,70 L350,60 L390,55 L430,45 L470,35 L470,190 Z"
                            fill="url(#orangeGlow)"
                          />

                          {/* Target dashed line in dark amber */}
                          <path
                            d="M30,155 L70,150 L110,145 L150,135 L190,125 L230,115 L270,105 L310,95 L350,85 L390,80 L430,75 L470,70"
                            fill="none"
                            stroke="#b45309"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />

                          {/* Revenue line in brand orange */}
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            d="M30,150 L70,140 L110,130 L150,110 L190,140 L230,100 L270,80 L310,70 L350,60 L390,55 L430,45 L470,35"
                            fill="none"
                            stroke="#f97316"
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
                                  fill="#f97316"
                                  className={`transition-all duration-200 cursor-pointer ${hoveredMonth === i ? 'r-6 fill-white stroke-orange-600 stroke-2' : ''}`}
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
                            className="absolute bg-white/95 border border-orange-500/20 shadow-xl rounded-lg p-2 text-[10px] pointer-events-none"
                            style={{ 
                              left: `${25 + hoveredMonth * 7.5}%`, 
                              top: `${[150, 140, 130, 110, 140, 100, 80, 70, 60, 55, 45, 35][hoveredMonth] - 50}px` 
                            }}
                          >
                            <p className="font-bold text-orange-600">{months[hoveredMonth]}</p>
                            <p className="text-zinc-800">Rev: ${[180, 200, 230, 280, 200, 310, 370, 400, 430, 450, 490, 540][hoveredMonth]}K</p>
                            <p className="text-zinc-400">Tgt: ${[170, 180, 190, 210, 240, 270, 300, 330, 360, 380, 400, 420][hoveredMonth]}K</p>
                          </div>
                        )}
                      </div>

                      {/* X Axis Labels */}
                      <div className="flex justify-between px-3 text-[9px] text-zinc-400 pt-2 border-t border-zinc-100">
                        {months.map((m) => <span key={m}>{m}</span>)}
                      </div>
                    </div>

                    {/* Right: Pipeline Stages progress list */}
                    <div className="lg:col-span-4 bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900">Pipeline Stages</h3>
                        <p className="text-[9px] text-zinc-400">Distribution by stage</p>
                      </div>

                      <div className="space-y-4 my-4">
                        {[
                          { stage: 'Lead', count: 892, pct: 45, fromColor: 'from-orange-600', toColor: 'to-orange-500' },
                          { stage: 'Qualified', count: 556, pct: 28, fromColor: 'from-orange-500', toColor: 'to-amber-500' },
                          { stage: 'Proposal', count: 357, pct: 18, fromColor: 'from-amber-500', toColor: 'to-amber-400' },
                          { stage: 'Negotiation', count: 179, pct: 9, fromColor: 'from-amber-400', toColor: 'to-yellow-500' },
                        ].map((stage, i) => (
                          <div key={i} className="space-y-1.5">
                            <div className="flex justify-between text-[10px]">
                              <span className="text-zinc-600 font-semibold">{stage.stage}</span>
                              <span className="text-zinc-800 font-bold">{stage.count} <span className="text-zinc-400 font-normal">({stage.pct}%)</span></span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-zinc-100 overflow-hidden">
                              <motion.div
                                initial={{ width: '0%' }}
                                animate={{ width: `${stage.pct}%` }}
                                transition={{ duration: 1.2, delay: i * 0.1 }}
                                className={`h-full rounded-full bg-gradient-to-r ${stage.fromColor} ${stage.toColor}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-zinc-100 flex justify-between items-baseline">
                        <span className="text-[10px] text-zinc-400">Total Pipeline Value</span>
                        <span className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">
                          $4.8M
                        </span>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* VIEW 1: REPORTS */}
              {activeIndex === 1 && (
                <>
                  {/* Top Reports Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Sales Summary', desc: 'Monthly revenue and deal metrics', icon: BarChart2, color: 'text-orange-600' },
                      { label: 'Conversion Rates', desc: 'Funnel performance analysis', icon: TrendingUp, color: 'text-orange-500' },
                      { label: 'Lead Sources', desc: 'Channel attribution breakdown', icon: PieChart, color: 'text-amber-700' },
                      { label: 'Forecast', desc: 'Revenue predictions & targets', icon: Calendar, color: 'text-amber-500' },
                    ].map((card, i) => (
                      <div key={i} className="bg-white border border-zinc-200/80 rounded-xl p-3.5 hover:border-orange-500/30 transition-all cursor-pointer flex flex-col justify-between group shadow-[0_2px_8px_rgba(249,115,22,0.02)]">
                        <div>
                          <div className={`p-2 rounded-lg bg-orange-500/10 w-9 h-9 flex items-center justify-center ${card.color}`}>
                            <card.icon className="w-5 h-5" />
                          </div>
                          <h4 className="mt-3 text-xs sm:text-sm font-bold text-zinc-800 group-hover:text-orange-600 transition-colors">{card.label}</h4>
                          <p className="text-[9px] sm:text-[10px] text-zinc-400 leading-tight mt-1">{card.desc}</p>
                        </div>
                        <span className="text-[9px] text-orange-600 font-bold mt-4 flex items-center gap-1">
                          View Report <span className="transition-transform group-hover:translate-x-0.5">→</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Body widgets (Left: Conversion trend wave, Right: Donut leads) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    
                    {/* Left: Conversion Rate Trend (Wave Chart) */}
                    <div className="lg:col-span-7 bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="text-sm font-bold text-zinc-900">Conversion Rate Trend</h3>
                          <p className="text-[9px] text-zinc-400">Monthly lead to deal conversion</p>
                        </div>
                        <span className="text-[9px] bg-orange-500/10 text-orange-600 border border-orange-500/20 px-2 py-0.5 rounded-full font-bold">
                          +111% YoY
                        </span>
                      </div>

                      {/* SVG Grid and smooth orange wave */}
                      <div className="relative h-44 w-full">
                        <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="orangeGlow2" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#ea580c" stopOpacity="0.12" />
                              <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Grid Lines */}
                          {[0, 40, 80, 120, 160].map((val) => (
                            <line key={val} x1="30" y1={val === 160 ? 150 : val + 10} x2="470" y2={val === 160 ? 150 : val + 10} stroke="rgba(249,115,22,0.05)" strokeWidth="1" strokeDasharray="3 3" />
                          ))}

                          {/* Filled area */}
                          <path
                            d="M30,150 L30,136 L70,120 L110,128 L150,104 L190,112 L230,88 L270,72 L310,64 L350,76 L390,56 L430,48 L470,32 L470,150 Z"
                            fill="url(#orangeGlow2)"
                          />

                          {/* Smooth orange wave line */}
                          <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            d="M30,136 L70,120 L110,128 L150,104 L190,112 L230,88 L270,72 L310,64 L350,76 L390,56 L430,48 L470,32"
                            fill="none"
                            stroke="#ea580c"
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
                                fill="#ea580c"
                                className="hover:r-6 hover:fill-white cursor-pointer transition-all"
                              />
                            )
                          })}
                        </svg>
                      </div>

                      {/* X Axis Labels */}
                      <div className="flex justify-between px-3 text-[9px] text-zinc-400 pt-2 border-t border-zinc-100">
                        {months.map((m) => <span key={m}>{m}</span>)}
                      </div>
                    </div>

                    {/* Right: Lead Sources */}
                    <div className="lg:col-span-5 bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900">Lead Sources</h3>
                        <p className="text-[9px] text-zinc-400">Where your leads come from</p>
                      </div>

                      <div className="flex flex-row items-center gap-6 my-4">
                        
                        {/* Interactive SVG Donut */}
                        <div className="relative w-32 h-32 flex-none">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="40" fill="transparent" stroke="rgba(249,115,22,0.03)" strokeWidth="10" />
                            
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
                            <span className="text-[10px] text-zinc-400 uppercase font-bold">
                              {hoveredDonut || 'Total'}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-zinc-950">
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
                                className={`flex items-center justify-between p-1 rounded-md transition-colors cursor-pointer ${isHovered ? 'bg-zinc-100' : ''}`}
                                onMouseEnter={() => setHoveredDonut(slice.label)}
                                onMouseLeave={() => setHoveredDonut(null)}
                              >
                                <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px]">
                                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: slice.color }} />
                                  <span className="text-zinc-600 font-bold">{slice.label}</span>
                                </div>
                                <div className="text-[10px] text-right font-mono">
                                  <span className="text-zinc-800 font-bold">{slice.pct}%</span>
                                  <span className="text-[8px] text-zinc-400 block sm:inline sm:ml-1">({slice.count})</span>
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

              {/* VIEW 2: FORECAST */}
              {activeIndex === 2 && (
                <>
                  {/* Top Forecast Metrics */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Q2 Forecast', value: '$2.1M', sub: 'Target: $1.8M', trend: '+17%', color: 'text-orange-600', icon: Target },
                      { label: 'Forecast Accuracy', value: '94%', sub: 'Last 6 months avg', trend: '+2.3%', color: 'text-orange-500', icon: CheckCircle },
                      { label: 'Pipeline Coverage', value: '3.2x', sub: 'vs quota limit', trend: '+0.4x', color: 'text-amber-700', icon: TrendingUp },
                      { label: 'At-Risk Revenue', value: '$395K', sub: '3 deals flagged', trend: '-12%', color: 'text-red-500', icon: AlertTriangle },
                    ].map((card, i) => (
                      <div key={i} className="bg-white border border-zinc-200/80 rounded-xl p-3.5 flex flex-col justify-between hover:border-orange-500/30 transition-all shadow-[0_2px_8px_rgba(249,115,22,0.02)]">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-wider">{card.label}</p>
                            <span className="text-xl sm:text-2xl font-bold text-zinc-950 block mt-1.5">{card.value}</span>
                          </div>
                          <div className={`p-1.5 rounded-lg bg-orange-500/10 ${card.color}`}>
                            <card.icon className="w-4.5 h-4.5" />
                          </div>
                        </div>
                        <div className="mt-3 flex justify-between items-baseline text-[9px] border-t border-zinc-100 pt-2">
                          <span className="text-zinc-400 font-bold">{card.sub}</span>
                          <span className={`font-bold px-1 py-0.5 rounded ${i === 3 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                            {card.trend}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom: Large Forecast triple line chart */}
                  <div className="bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900">Revenue Forecast vs Actual</h3>
                        <p className="text-[9px] text-zinc-400">Tracking live projection alignment</p>
                      </div>
                      <div className="flex items-center gap-3 text-[9px] text-zinc-600 font-bold">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" /> Actual</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-600" /> Forecast</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-1 border-t border-dashed border-zinc-400" /> Target</span>
                      </div>
                    </div>

                    <div className="relative h-48 w-full">
                      <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                        {/* Grid lines */}
                        {[0, 50, 100, 150, 200].map((y) => (
                          <line key={y} x1="30" y1={y === 200 ? 190 : y + 10} x2="470" y2={y === 200 ? 190 : y + 10} stroke="rgba(249,115,22,0.05)" strokeWidth="1" strokeDasharray="3 3" />
                        ))}

                        {/* Dashed Target line in grey */}
                        <path
                          d="M30,150 L70,145 L110,142 L150,142 L190,138 L230,135 L270,130 L310,128 L350,128 L390,120 L430,115 L470,110"
                          fill="none"
                          stroke="rgba(0,0,0,0.25)"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />

                        {/* Forecast line in orange-600 */}
                        <path
                          d="M30,160 L70,150 L110,142 L150,138 L190,135 L230,128 L270,120 L310,115 L350,110 L390,108 L430,98 L470,88"
                          fill="none"
                          stroke="#ea580c"
                          strokeWidth="1.5"
                        />

                        {/* Actual line in brand orange */}
                        <motion.path
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.5, ease: 'easeOut' }}
                          d="M30,155 L70,145 L110,140 L150,135 L190,142 L230,128 L270,118"
                          fill="none"
                          stroke="#f97316"
                          strokeWidth="2.5"
                        />
                      </svg>
                    </div>

                    {/* X Axis Labels */}
                    <div className="flex justify-between px-3 text-[9px] text-zinc-400 pt-2 border-t border-zinc-100">
                      {months.map((m) => <span key={m}>{m}</span>)}
                    </div>
                  </div>
                </>
              )}

              {/* VIEW 3: LEADS TAB */}
              {activeIndex === 3 && (
                <>
                  {/* Lead metrics grid */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {[
                      { label: 'Total Enquiries (Dummy Data)', value: '892', sub: 'Last 30 days', icon: Users, color: 'text-orange-600' },
                      { label: 'High Intent (Scored) (Dummy Data)', value: '660', sub: 'Intent > 7.0 / 10', icon: Target, color: 'text-orange-500' },
                      { label: 'Avg. Lead Score (Dummy Data)', value: '7.4 / 10', sub: 'Category Avg: 5.2', icon: TrendingUp, color: 'text-amber-700' },
                      { label: 'Speed-to-Contact (Dummy Data)', value: '2.4 Min', sub: 'Auto-sync routing', icon: BarChart2, color: 'text-amber-500' },
                    ].map((card, i) => (
                      <div key={i} className="bg-white border border-zinc-200/80 rounded-xl p-3 sm:p-3.5 shadow-[0_2px_8px_rgba(249,115,22,0.02)]">
                        <p className="text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-wider">{card.label}</p>
                        <div className="flex justify-between items-baseline mt-2">
                          <span className="text-lg sm:text-xl font-bold text-zinc-950">{card.value}</span>
                          <span className="text-[8px] text-zinc-400 block sm:inline">{card.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Leads Intake Table */}
                  <div className="bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 shadow-[0_4px_16px_rgba(249,115,22,0.03)] overflow-hidden">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900 font-sans">Active Leads Stream (Dummy Data)</h3>
                        <p className="text-[9px] text-zinc-400">Live qualification queue (Dummy Data)</p>
                      </div>
                      <div className="text-[9px] text-zinc-400 font-bold uppercase tracking-wider">
                        Real-time auto updates
                      </div>
                    </div>

                    <div data-lenis-prevent className="overflow-x-auto overscroll-contain">
                      <table className="w-full text-left text-[11px] font-sans border-collapse">
                        <thead>
                          <tr className="border-b border-zinc-200 text-zinc-500 font-bold">
                            <th className="py-2.5 px-3">Candidate (Dummy Data)</th>
                            <th className="py-2.5 px-3">Source Channel (Dummy Data)</th>
                            <th className="py-2.5 px-3 text-center">Intent Score (Dummy Data)</th>
                            <th className="py-2.5 px-3 text-right">Status (Dummy Data)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: 'Aditya V. (Dummy Data)', region: 'Hyderabad, TS', source: 'Google Search (TS EAPCET)', score: '9.4', status: 'Highly Qualified', badge: 'bg-green-100 text-green-700' },
                            { name: 'Siddharth R. (Dummy Data)', region: 'Vijayawada, AP', source: 'Instagram Ads (CSE Reels)', score: '8.8', status: 'Follow-up Drip', badge: 'bg-orange-100 text-orange-700' },
                            { name: 'Ananya K. (Dummy Data)', region: 'Warangal, TS', source: 'Google Search (B.Tech)', score: '7.8', status: 'Counselor Assigned', badge: 'bg-blue-100 text-blue-700' },
                            { name: 'Meghana P. (Dummy Data)', region: 'Karimnagar, TS', source: 'WhatsApp Drip (Scholarship)', score: '8.5', status: 'Highly Qualified', badge: 'bg-green-100 text-green-700' },
                            { name: 'Rohan M. (Dummy Data)', region: 'Hyderabad, TS', source: 'YouTube Tour (Placement Story)', score: '6.2', status: 'Contacted', badge: 'bg-zinc-100 text-zinc-700' },
                          ].map((lead, idx) => (
                            <tr key={idx} className="border-b border-zinc-100 hover:bg-orange-500/5 transition-colors group/row">
                              <td className="py-3 px-3">
                                <div className="font-bold text-zinc-800">{lead.name}</div>
                                <div className="text-[9px] text-zinc-400">{lead.region}</div>
                              </td>
                              <td className="py-3 px-3 text-zinc-600 font-mono text-[10px]">{lead.source}</td>
                              <td className="py-3 px-3 text-center">
                                <div className="inline-flex items-center gap-1.5 justify-center">
                                  <div className="h-1.5 w-16 bg-zinc-100 rounded-full overflow-hidden shrink-0">
                                    <div className="h-full bg-orange-500 rounded-full" style={{ width: `${parseFloat(lead.score) * 10}%` }} />
                                  </div>
                                  <span className="font-bold font-mono text-zinc-700">{lead.score}</span>
                                </div>
                              </td>
                              <td className="py-3 px-3 text-right">
                                <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${lead.badge}`}>
                                  {lead.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {/* VIEW 4: CHANNELS TAB */}
              {activeIndex === 4 && (
                <>
                  {/* Channels grid summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { 
                        title: 'Google Search Ads (Dummy Data)', 
                        leads: '1,848 (Dummy Data)', 
                        spend: '₹7,20,000 (Dummy Data)', 
                        ctr: '7.2% (Dummy Data)', 
                        roi: '5.8x ROI (Dummy Data)', 
                        pct: '44%', 
                        color: 'from-orange-600 to-orange-500' 
                      },
                      { 
                        title: 'Social Video (IG/YT) (Dummy Data)', 
                        leads: '1,218 (Dummy Data)', 
                        spend: '₹4,75,000 (Dummy Data)', 
                        ctr: '5.8% (Dummy Data)', 
                        roi: '4.2x ROI (Dummy Data)', 
                        pct: '29%', 
                        color: 'from-orange-500 to-amber-500' 
                      },
                      { 
                        title: 'WhatsApp Automation (Dummy Data)', 
                        leads: '820 (Dummy Data)', 
                        spend: '₹1,15,000 (Dummy Data)', 
                        ctr: '72% open (Dummy Data)', 
                        roi: '8.4x ROI (Dummy Data)', 
                        pct: '20%', 
                        color: 'from-amber-500 to-amber-400' 
                      },
                      { 
                        title: 'Email Drip Journeys (Dummy Data)', 
                        leads: '244 (Dummy Data)', 
                        spend: '₹80,000 (Dummy Data)', 
                        ctr: '34% CTR (Dummy Data)', 
                        roi: '6.2x ROI (Dummy Data)', 
                        pct: '7%', 
                        color: 'from-amber-400 to-yellow-500' 
                      },
                    ].map((ch, i) => (
                      <div key={i} className="bg-white border border-zinc-200/80 rounded-xl p-4 shadow-[0_2px_8px_rgba(249,115,22,0.02)] flex flex-col justify-between hover:border-orange-500/30 transition-all">
                        <div>
                          <div className="flex justify-between items-baseline mb-3">
                            <h4 className="text-[11px] font-bold text-zinc-900 leading-tight truncate max-w-[80%] font-sans">{ch.title}</h4>
                            <span className="text-[10px] font-black text-orange-600">{ch.pct}</span>
                          </div>
                          
                          <div className="space-y-1.5 text-[10px] font-mono">
                            <div className="flex justify-between">
                              <span className="text-zinc-400">Leads:</span>
                              <span className="text-zinc-800 font-bold">{ch.leads}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-400">Ad Spend:</span>
                              <span className="text-zinc-800 font-bold">{ch.spend}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-400">CTR / Perf:</span>
                              <span className="text-orange-500 font-bold">{ch.ctr}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-zinc-400">Yield:</span>
                              <span className="text-green-600 font-bold">{ch.roi}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 space-y-1">
                          <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                            <motion.div 
                              className={`h-full rounded-full bg-gradient-to-r ${ch.color}`}
                              initial={{ width: '0%' }}
                              animate={{ width: ch.pct }}
                              transition={{ duration: 1.2 }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* VIEW 5: ATTRIBUTION TAB */}
              {activeIndex === 5 && (
                <>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left side: Model weights visual chart */}
                    <div className="lg:col-span-7 bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-sm font-bold text-zinc-900 font-sans">Multi-Touch Weight Distribution (Dummy Data)</h3>
                          <span className="text-[9px] font-bold text-orange-500 bg-orange-500/10 border border-orange-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            GeoDisha Multi-Touch
                          </span>
                        </div>
                        <p className="text-[9px] text-zinc-400 leading-relaxed mb-6 font-sans">
                          Attributes credit across student decision touchpoints, eliminating single last-click reporting bias. (Dummy Data)
                        </p>
                      </div>

                      <div className="space-y-4 my-2">
                        {[
                          { touchpoint: 'Google Search (First Touch Discovery - Dummy Data)', weight: 45, color: 'bg-gradient-to-r from-orange-600 to-orange-500' },
                          { touchpoint: 'Instagram Reels (Campus & Trust Story - Dummy Data)', weight: 25, color: 'bg-gradient-to-r from-orange-500 to-amber-500' },
                          { touchpoint: 'Web Chatbot (Query Clarification - Dummy Data)', weight: 15, color: 'bg-gradient-to-r from-amber-500 to-amber-400' },
                          { touchpoint: 'WhatsApp Drip Journey (Scholarship Nudge - Dummy Data)', weight: 15, color: 'bg-gradient-to-r from-amber-400 to-yellow-500' },
                        ].map((tp, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-[10px]">
                              <span className="text-zinc-600 font-sans truncate max-w-[85%]">{tp.touchpoint}</span>
                              <span className="text-zinc-950 font-bold font-mono">{tp.weight}% weight</span>
                            </div>
                            <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                              <motion.div 
                                className={`h-full rounded-full ${tp.color}`}
                                initial={{ width: '0%' }}
                                animate={{ width: `${tp.weight}%` }}
                                transition={{ duration: 1.2 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-zinc-100 text-[10px] text-zinc-400 flex justify-between font-sans">
                        <span>Attribution Model Enabled (Dummy Data)</span>
                        <span className="text-orange-500 font-bold">100% Fully Attributed</span>
                      </div>
                    </div>

                    {/* Right side: CAC improvements snap comparison */}
                    <div className="lg:col-span-5 bg-white border border-zinc-200/80 rounded-xl p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_16px_rgba(249,115,22,0.03)]">
                      <div>
                        <h3 className="text-sm font-bold text-zinc-900 font-sans">Attribution Intelligence Metrics (Dummy Data)</h3>
                        <p className="text-[9px] text-zinc-400">Marketing yield efficiency statistics (Dummy Data)</p>
                      </div>

                      <div className="space-y-4 my-4">
                        {/* CAC comparative */}
                        <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-between">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-zinc-400 font-sans block leading-none mb-1">
                              Sourced Cost Per Student (CAC) (Dummy Data)
                            </span>
                            <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 tracking-tight">
                              ₹390 (Dummy Data)
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-green-600 bg-green-100 border border-green-200 px-2 py-0.5 rounded-full font-mono">
                            -58% CPL (Dummy Data)
                          </span>
                        </div>

                        {/* Model Accuracy */}
                        <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-between">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-zinc-400 font-sans block leading-none mb-1">
                              Attribution System Accuracy (Dummy Data)
                            </span>
                            <div className="text-2xl font-black text-zinc-800 tracking-tight font-mono">
                              98% (Dummy Data)
                            </div>
                          </div>
                          <span className="text-[10px] font-bold text-orange-600 bg-orange-100 border border-orange-200 px-2 py-0.5 rounded-full font-mono">
                            Active Match (Dummy Data)
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 text-[10px] text-zinc-400 font-sans flex justify-between">
                        <span>Attributed Pipeline Yield (Dummy Data)</span>
                        <span className="text-green-600 font-bold font-mono">$2.4M (Dummy Data)</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Bottom Bar ────────────────────────────────────────── */}
      <div className="flex-none flex items-center justify-between px-4 py-2 border-t border-zinc-200 bg-[#f4f4ec] text-[9px] text-zinc-400 font-bold">
        <div className="hidden md:flex items-center gap-4">
          {['Data → Capture', 'Telemetry → Intent', 'Spike → CRM Sync', 'Outcomes → Attributed'].map((step, i) => (
            <div key={step} className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500" style={{ opacity: 1 - i * 0.2 }} />
              <span>{step}</span>
            </div>
          ))}
        </div>
        <span className="text-orange-600 font-extrabold mx-auto md:mx-0 uppercase tracking-widest font-mono">Decision Intelligence Enabled</span>
      </div>
    </div>
  )
}

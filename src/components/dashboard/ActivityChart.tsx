'use client'

import { motion } from 'framer-motion'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts'
import { useState, useEffect } from 'react'

const data = [
  { day: 'Mon', activity: 45 },
  { day: 'Tue', activity: 52 },
  { day: 'Wed', activity: 38 },
  { day: 'Thu', activity: 65 },
  { day: 'Fri', activity: 48 },
  { day: 'Sat', activity: 72 },
  { day: 'Sun', activity: 60 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        <p className="text-white/60 text-xs uppercase tracking-wider mb-1">{label}</p>
        <p className="text-primary font-bold text-xl drop-shadow-[0_0_8px_rgba(198,255,0,0.5)]">
          {payload[0].value} <span className="text-xs text-white/40">pts</span>
        </p>
      </div>
    )
  }
  return null
}

export function ActivityChart() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="col-span-full lg:col-span-8 glass-card rounded-3xl p-6 flex flex-col relative group z-10"
    >
      <div className="flex flex-row items-center justify-between mb-6">
        <h2 className="text-xl font-bold uppercase tracking-wider text-white">Activity Progress</h2>
        <div className="flex bg-black/40 border border-white/5 p-1 rounded-lg gap-1">
          <button className="px-3 py-1.5 text-xs font-bold rounded-md bg-primary text-black tracking-widest uppercase shadow-[0_0_15px_rgba(198,255,0,0.3)] transition-all">Week</button>
          <button className="px-3 py-1.5 text-xs font-medium rounded-md hover:bg-white/5 text-white/50 hover:text-white transition-colors uppercase tracking-widest">Month</button>
        </div>
      </div>
      
      <div className="h-[350px] w-full flex-1 relative z-10">
        {mounted && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C6FF00" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#C6FF00" stopOpacity={0}/>
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#888', fontSize: 11, fontWeight: 600, textAnchor: 'middle' }} 
              dy={15}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#888', fontSize: 11, fontWeight: 600 }} 
              dx={-10}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2, strokeDasharray: '4 4' }} />
            <Area 
              type="monotone" 
              dataKey="activity" 
              stroke="#C6FF00" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorActivity)" 
              activeDot={{ r: 6, fill: '#080A0F', stroke: '#C6FF00', strokeWidth: 3, style: { filter: 'drop-shadow(0 0 8px rgba(198,255,0,0.8))' } }}
              style={{ filter: "url(#glow)" }}
            />
          </AreaChart>
        </ResponsiveContainer>
        )}
      </div>
      {/* Decorative background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/5 blur-[100px] rounded-full pointer-events-none -z-10 group-hover:scale-110 transition-transform duration-1000" />
    </motion.div>
  )
}

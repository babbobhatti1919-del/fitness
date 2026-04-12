'use client'

import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts'
import { useState, useEffect } from 'react'

const data = [
  { name: 'Protein', value: 30, color: '#C6FF00' },
  { name: 'Carbs', value: 50, color: '#00E5FF' },
  { name: 'Fats', value: 20, color: '#7B61FF' },
]

export function NutritionalOverview() {
  const [mounted, setMounted] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index)
  }

  const renderActiveShape = (props: any) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props
    
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius - 4}
          outerRadius={outerRadius + 8}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          style={{ filter: `drop-shadow(0 0 12px ${fill}80)` }}
        />
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
      </g>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="col-span-full lg:col-span-4 glass-card rounded-3xl p-6 flex flex-col relative group overflow-hidden z-10"
    >
      <h2 className="text-xl font-bold uppercase tracking-wider text-white mb-6">Nutritional Breakdown</h2>
      
      <div className="flex-1 flex flex-col items-center">
        {/* 3D Donut Container */}
        <motion.div 
          animate={{ rotateY: [0, 10, 0, -10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="h-[240px] w-full relative"
          style={{ perspective: 1000 }}
        >
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  // @ts-ignore
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  onMouseEnter={onPieEnter}
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={10}
                />
              </PieChart>
            </ResponsiveContainer>
          )}

          {/* Center Goal Tracker */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="px-3 py-1 rounded-full bg-[#FF4D2B]/10 border border-[#FF4D2B]/30 flex items-center justify-center mb-1"
            >
              <span className="text-[10px] uppercase font-bold text-[#FF4D2B] tracking-widest">Goal Active</span>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-3xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] flex items-center gap-1"
            >
              🔥 1,840
            </motion.div>
            <span className="text-xs text-white/40 uppercase tracking-widest">Kcal</span>
          </div>
        </motion.div>
        
        <div className="w-full space-y-3 mt-6 relative z-10">
          {data.map((item, i) => (
            <motion.div 
              key={item.name} 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              onMouseEnter={() => setActiveIndex(i)}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                <span className="text-sm font-bold text-white/80 uppercase tracking-wider">{item.name}</span>
              </div>
              <span className="text-sm font-black text-white">{item.value}%</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none -z-10 group-hover:bg-primary/10 transition-colors duration-1000" />
    </motion.div>
  )
}

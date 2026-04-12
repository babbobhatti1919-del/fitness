'use client'

import { Activity, Flame, Footprints, Droplets } from 'lucide-react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

function TiltCard({ children, className }: { children: React.ReactNode, className?: string }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-6, 6])

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = event.clientX - rect.left
    const mouseY = event.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("glass-card p-6 relative group z-10 hover:z-20", className)}
    >
      <div style={{ transform: "translateZ(30px)" }} className="relative z-10 w-full h-full">
        {children}
      </div>
      {/* 3D Drop shadow under the card */}
      <div 
        className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500 rounded-[20px] -z-10" 
        style={{ transform: "translateZ(-10px)" }}
      />
    </motion.div>
  )
}

export function StatCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* 1. Steps Card */}
      <TiltCard>
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20">
            <Footprints className="w-5 h-5 text-primary" />
          </div>
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md">Target: 10,000</span>
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1 tracking-wide">Steps</p>
            <motion.h3 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-black tracking-tighter text-white"
            >
              8,432
            </motion.h3>
          </div>
          
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="none" />
              <motion.circle 
                cx="32" cy="32" r="28" 
                stroke="#C6FF00" 
                strokeWidth="6" 
                fill="none" 
                strokeLinecap="round"
                initial={{ strokeDasharray: "175", strokeDashoffset: "175" }}
                animate={{ strokeDashoffset: 175 - (175 * 0.84) }}
                transition={{ duration: 2, ease: "easeOut" }}
                style={{ filter: "drop-shadow(0 0 6px rgba(198,255,0,0.5))" }}
              />
            </svg>
            <span className="absolute text-xs font-bold text-primary">84%</span>
          </div>
        </div>
      </TiltCard>

      {/* 2. Calories Card */}
      <TiltCard>
        <div className="flex justify-between items-start mb-6">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
            className="p-3 rounded-2xl bg-[#FF4D2B]/10 border border-[#FF4D2B]/20"
          >
            <Flame className="w-5 h-5 text-[#FF4D2B]" />
          </motion.div>
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md">Target: 2,200</span>
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1 tracking-wide">Calories (kcal)</p>
            <motion.h3 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-black tracking-tighter text-white"
            >
              1,540
            </motion.h3>
          </div>
        </div>
        
        <div className="mt-5 h-1.5 w-full bg-white/5 rounded-full overflow-hidden relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '70%' }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="absolute top-0 left-0 h-full bg-[#FF4D2B]"
            style={{ boxShadow: "0 0 10px #FF4D2B" }}
          />
        </div>
      </TiltCard>

      {/* 3. Workouts Card */}
      <TiltCard>
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 rounded-2xl bg-[#7B61FF]/10 border border-[#7B61FF]/20">
            <Activity className="w-5 h-5 text-[#7B61FF]" />
          </div>
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md">Target: 5</span>
        </div>
        
        <div className="flex justify-between items-end">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1 tracking-wide">Workouts</p>
            <motion.h3 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-black tracking-tighter text-white"
            >
              4
            </motion.h3>
          </div>
          
          <div className="flex items-end gap-1.5 h-16 pb-1">
            {[40, 70, 45, 90, 20].map((h, j) => (
              <motion.div 
                key={j}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 1, delay: 0.5 + j * 0.1 }}
                className={cn("w-2 rounded-t-sm", j === 3 ? "bg-[#7B61FF] shadow-[0_0_8px_#7B61FF]" : "bg-white/10")}
              />
            ))}
          </div>
        </div>
      </TiltCard>

      {/* 4. Water Card */}
      <TiltCard>
        <div className="flex justify-between items-start mb-6 relative">
          <div className="p-3 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 left-0 w-[200%] h-8 bg-[#00E5FF]/30 blur-[2px] rounded-[100%]"
            />
            <Droplets className="w-5 h-5 text-[#00E5FF] relative z-10" />
          </div>
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md">Target: 2.5L</span>
        </div>
        
        <div className="flex justify-between items-end relative z-10">
          <div>
            <p className="text-sm text-muted-foreground font-medium mb-1 tracking-wide">Hydration</p>
            <motion.h3 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-4xl font-black tracking-tighter text-white flex items-baseline gap-1"
            >
              1.2<span className="text-xl text-[#00E5FF]">L</span>
            </motion.h3>
          </div>
        </div>

        <div className="mt-5 h-2 w-full bg-white/5 rounded-full overflow-hidden relative">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '-52%' }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#00E5FF]/20 to-[#00E5FF]"
            style={{ boxShadow: "0 0 15px rgba(0,229,255,0.6)" }}
          />
        </div>
      </TiltCard>

    </div>
  )
}

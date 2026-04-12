'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface FloatingStatCardProps {
  icon: string
  label: string
  value: string
  delay?: number
  duration?: number
  className?: string
}

export function FloatingStatCard({ icon, label, value, delay = 0, duration = 4, className }: FloatingStatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0], // Bobbing animation
      }}
      transition={{
        opacity: { duration: 0.8, delay },
        scale: { duration: 0.8, delay },
        y: {
          duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay + 0.5 // Start bobbing after entry
        }
      }}
      className={`relative group px-3 py-2.5 w-fit min-w-[120px] rounded-[16px] border-[0.5px] border-border/40 bg-card/30 backdrop-blur-xl shadow-[0_0_30px_-10px_rgba(0,0,0,0.3)] flex flex-col gap-0.5 z-30 transition-all duration-500 hover:border-primary/40 hover:bg-card/50 hover:shadow-[0_0_40px_-5px_rgba(232,255,59,0.1)] ${className}`}
    >
      {/* Premium Detail: Pulsing active node */}
      <div className="absolute top-3 right-3 flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
      </div>

      <div className="flex items-center gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
        <span className="text-sm filter drop-shadow-[0_0_5px_rgba(232,255,59,0.3)]">{icon}</span>
        <span className="premium-label !text-[8px] !tracking-[0.4em] text-muted-foreground">{label}</span>
      </div>
      <div className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 tracking-tight">
        {value}
      </div>

      {/* Decorative inner glow */}
      <div className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  )
}

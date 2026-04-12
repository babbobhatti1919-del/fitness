'use client'

import { motion } from 'framer-motion'
import { Brain, BellRing, ChevronRight } from 'lucide-react'

export function SmartInsights() {
  return (
    <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6 rounded-3xl relative overflow-hidden group cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/10 to-transparent opacity-50 pointer-events-none transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative z-10 flex items-center gap-5">
          <div className="p-4 rounded-2xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
            <BellRing className="w-6 h-6 text-[#00E5FF]" />
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black text-[#00E5FF] uppercase tracking-[0.3em] mb-1">Smart Alert</h4>
            <p className="text-white font-medium text-lg leading-snug">You’re only <span className="text-primary font-bold drop-shadow-[0_0_8px_rgba(198,255,0,0.5)]">1,568 steps</span> away from your daily goal!</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.2 }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-6 rounded-3xl relative overflow-hidden group cursor-pointer"
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-[#7B61FF]/10 to-transparent opacity-50 pointer-events-none transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative z-10 flex items-center gap-5">
          <div className="p-4 rounded-2xl bg-[#7B61FF]/10 border border-[#7B61FF]/20 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(123,97,255,0.2)]">
            <Brain className="w-6 h-6 text-[#7B61FF]" />
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black text-[#7B61FF] uppercase tracking-[0.3em] mb-1">AI Insight</h4>
            <p className="text-white font-medium text-lg text-white/90 leading-snug">You burn <span className="text-white font-bold decoration-[#7B61FF] underline underline-offset-4 decoration-2">18% more calories</span> on weekends on average.</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.2 }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/5 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

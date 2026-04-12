'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Brain, 
  LineChart, 
  UtensilsCrossed, 
  History, 
  HeartPulse, 
  Flame, 
  X, 
  ArrowUpRight,
  Activity,
  Zap,
  Clock,
  Target
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface CardData {
  id: string
  title: string
  subtitle: string
  category: string
  icon: React.ElementType
  color: string
  glowColor: string
  description: string
}

const CARDS: CardData[] = [
  {
    id: 'ai-workout',
    title: 'AI Workout Insights',
    subtitle: 'Personalized neural recommendations based on your performance and goals.',
    category: 'Neural',
    icon: Brain,
    color: 'text-white',
    glowColor: 'rgba(255, 255, 255, 0.1)',
    description: 'Our advanced neural network analyzes your heart rate variability, training volume, and sleep quality to suggest the optimal workout intensity for today. Expect 15% better recovery by following these insights.'
  },
  {
    id: 'analytics',
    title: 'Real-Time Analytics',
    subtitle: 'Detailed orbital charts and metrics to track your progress over time.',
    category: 'Neural', // Note: Image says Neural for Analytics too
    icon: LineChart,
    color: 'text-primary',
    glowColor: 'rgba(198, 255, 0, 0.2)',
    description: 'Monitor your fitness trajectory with precision. Our real-time engine processes over 50 data points per session to give you a clear view of your metabolic health and cardiovascular efficiency.'
  },
  {
    id: 'nutrition',
    title: 'Nutrition Tracker',
    subtitle: 'Log your daily fuel and track metabolic macros automatically.',
    category: 'Fuel',
    icon: UtensilsCrossed,
    color: 'text-white',
    glowColor: 'rgba(255, 255, 255, 0.1)',
    description: 'Optimize your intake with AI-driven nutrient timing. Track macros, hydration, and micronutrient density to ensure your body has the perfect fuel for every training stage.'
  },
  {
    id: 'history',
    title: 'Activity History',
    subtitle: 'Comprehensive immutable log of all past workouts and achievements.',
    category: 'Legacy',
    icon: History,
    color: 'text-white',
    glowColor: 'rgba(255, 255, 255, 0.1)',
    description: 'Your fitness journey, preserved on the ledger. Review every set, rep, and personal record with interactive maps and performance heatmaps.'
  },
  {
    id: 'vitals',
    title: 'Vitals Monitoring',
    subtitle: 'Monitor heart rate, sleep, and other critical bio-metrics 24/7.',
    category: 'Bio',
    icon: HeartPulse,
    color: 'text-white',
    glowColor: 'rgba(255, 255, 255, 0.1)',
    description: 'Keep a finger on your pulse—literally. Real-time monitoring of RHR, HRV, and SpO2 to detect overtraining before it happens.'
  },
  {
    id: 'calorie',
    title: 'Calorie Tracker',
    subtitle: 'Track energy expenditure during workouts and throughout the day.',
    category: 'Energy',
    icon: Flame,
    color: 'text-white',
    glowColor: 'rgba(255, 255, 255, 0.1)',
    description: 'Precision energy accounting. Calculate your TDEE and active burn with medical-grade accuracy using our advanced motion algorithms.'
  }
]

export function InteractivePremiumGrid() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedCard = CARDS.find(card => card.id === selectedId)

  return (
    <div className="relative w-full py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CARDS.map((card) => (
          <motion.div
            key={card.id}
            layoutId={card.id}
            onClick={() => setSelectedId(card.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className={cn(
              "relative cursor-pointer overflow-hidden rounded-[2rem] border p-8 transition-all",
              selectedId === card.id 
                ? "bg-black border-primary/40 shadow-[0_0_50px_rgba(198,255,0,0.2)]" 
                : "bg-[#0B0F14]/80 border-white/5 hover:border-primary/20 hover:shadow-[0_0_30px_rgba(198,255,0,0.1)]",
              "group"
            )}
            style={{ 
              background: "linear-gradient(145deg, rgba(20, 24, 30, 0.6), rgba(8, 10, 15, 0.8))"
            }}
          >
            {/* Pulsing Background Glow for the "Active" feel or Analytics card */}
            {(selectedId === card.id || card.id === 'analytics') && (
              <motion.div 
                animate={{ 
                  opacity: [0.05, 0.15, 0.05],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full pointer-events-none"
              />
            )}
            
            <div className="relative z-10 h-full flex flex-col">
              <div className="flex justify-between items-start mb-10">
                <div className={cn(
                  "p-5 rounded-2xl border transition-all duration-500",
                  "bg-black/40 border-white/10 group-hover:border-primary/30 group-hover:shadow-[0_0_20px_rgba(198,255,0,0.15)]",
                  card.id === 'analytics' ? "shadow-[0_0_20px_rgba(198,255,0,0.25)] border-primary/30 bg-primary/10" : ""
                )}>
                  <card.icon className={cn("w-7 h-7", card.id === 'analytics' ? "text-primary" : "text-white/80")} />
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 group-hover:text-white/60 transition-colors">
                    {card.category}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center bg-white/5 group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 text-white group-hover:text-black" />
                  </div>
                </div>
              </div>

              <div className="mt-auto">
                <h3 className={cn(
                  "text-2xl font-black uppercase tracking-tight mb-4 transition-colors",
                  card.id === 'analytics' ? "text-primary drop-shadow-[0_0_15px_rgba(198,255,0,0.4)]" : "text-white group-hover:text-primary transition-colors duration-500"
                )}>
                  {card.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-[90%] group-hover:text-white/70 transition-colors duration-500">
                  {card.subtitle}
                </p>
                
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary group-hover:tracking-[0.3em] transition-all duration-500">Explore</span>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedId && selectedCard && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/90 backdrop-blur-3xl z-50 cursor-pointer"
            />
            
            {/* Expanded Modal */}
            <div className="fixed inset-0 flex items-center justify-center z-[60] p-4 md:p-8 pointer-events-none">
              <motion.div
                layoutId={selectedId}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className="w-full max-w-6xl h-full max-h-[85vh] bg-[#080A0F] border border-white/10 rounded-[3rem] overflow-hidden relative pointer-events-auto shadow-[0_50px_100px_rgba(0,0,0,0.9)] flex flex-col"
              >
                <button 
                  onClick={() => setSelectedId(null)}
                  className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors z-20 group"
                >
                  <X className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 h-full min-h-[600px]">
                  {/* Left Side: Info */}
                  <div className="p-12 md:p-16 flex flex-col justify-center">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center gap-4 mb-8">
                        <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 shadow-[0_0_20px_rgba(198,255,0,0.2)]">
                          <selectedCard.icon className="w-8 h-8 text-primary" />
                        </div>
                        <span className="text-[12px] font-black uppercase tracking-[0.4em] text-primary/50">
                          {selectedCard.category} SYSTEM
                        </span>
                      </div>
                      
                      <h2 className="text-5xl font-black uppercase tracking-tighter text-white mb-6 leading-none">
                        {selectedCard.title}
                      </h2>
                      
                      <p className="text-xl text-white/60 leading-relaxed mb-10 max-w-lg">
                        {selectedCard.description}
                      </p>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                          <div className="flex items-center gap-3 mb-2">
                            <Activity className="w-4 h-4 text-primary" />
                            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Efficiency</span>
                          </div>
                          <p className="text-2xl font-black text-white">94.2%</p>
                        </div>
                        <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
                          <div className="flex items-center gap-3 mb-2">
                            <Zap className="w-4 h-4 text-primary" />
                            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Optimization</span>
                          </div>
                          <p className="text-2xl font-black text-white">Elite</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Right Side: Visual/Placeholder */}
                  <div className="bg-[#0B0F14] p-12 md:p-16 relative overflow-hidden flex items-center justify-center border-l border-white/10">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="absolute -top-1/4 -right-1/4 w-[150%] h-[150%] bg-primary/5 blur-[120px] rounded-full animate-pulse" />
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
                    </div>

                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="relative z-10 w-full aspect-square flex items-center justify-center"
                    >
                      {/* Orbital Chart Placeholder */}
                      <div className="relative w-full h-full max-w-[400px]">
                        {[0, 1, 2].map((i) => (
                          <motion.div
                            key={i}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 border border-white/5 rounded-full"
                            style={{ margin: `${i * 15}%` }}
                          />
                        ))}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <motion.div
                              animate={{ 
                                scale: [1, 1.1, 1],
                                opacity: [0.5, 1, 0.5]
                              }}
                              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                              className="w-32 h-32 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 shadow-[0_0_50px_rgba(198,255,0,0.2)]"
                            >
                              <selectedCard.icon className="w-12 h-12 text-primary" />
                            </motion.div>
                            <p className="text-xs font-black uppercase tracking-[0.3em] text-white/40">Neural Sync Active</p>
                          </div>
                        </div>
                        
                        {/* Floating elements */}
                        <motion.div 
                          animate={{ y: [0, -20, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          className="absolute top-10 right-10 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
                        >
                          <Target className="w-5 h-5 text-primary mb-2" />
                          <p className="text-[10px] font-bold text-white/40 uppercase">Target</p>
                          <p className="text-sm font-black text-white">+12%</p>
                        </motion.div>
                        
                        <motion.div 
                          animate={{ y: [0, 20, 0] }}
                          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                          className="absolute bottom-10 left-10 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md"
                        >
                          <Clock className="w-5 h-5 text-primary mb-2" />
                          <p className="text-[10px] font-bold text-white/40 uppercase">Latency</p>
                          <p className="text-sm font-black text-white">12ms</p>
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Back Button Footer (Mobile) */}
                <div className="lg:hidden p-8 border-t border-white/10 bg-[#0B0F14]">
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="w-full py-4 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-primary transition-colors"
                  >
                    Return to Dashboard
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

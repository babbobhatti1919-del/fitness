'use client'

import { motion } from 'framer-motion'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { LiquidButton } from '@/components/ui/LiquidButton'
import { FloatingStatCard } from '@/components/ui/FloatingStatCard'
import { ArrowRight, Star, Activity } from 'lucide-react'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { cn } from '@/lib/utils'
import { HeroBackground } from './HeroBackground'

const headlineWords = ["TRACK.", "TRAIN.", "DOMINATE."]

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden dark" style={{ background: 'linear-gradient(160deg, #0A0A0A 0%, #111111 40%, #0D1208 70%, #0A0A0A 100%)' }}>
      <CustomCursor />

      {/* ─── Premium Layered Background System ─── */}
      <HeroBackground />

      {/* Top Navigation / Toggle */}
      <div className="absolute top-8 right-8 z-50">
        <ThemeToggle />
      </div>

      {/* Content layer — above all background effects */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start pt-12">

          {/* Left Column: Headline & CTA */}
          <div className="lg:col-span-8 space-y-12">

            {/* Elite Badge — Glassmorphism */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D6FF00]/20 glass-elite shadow-[0_0_30px_rgba(214,255,0,0.12)]"
            >
              <Star className="w-3 h-3 text-primary fill-primary" />
              <span className="premium-label tracking-[0.4em] text-primary">#1 Fitness Platform</span>
            </motion.div>

            {/* Action-Dynamic Headline: Staggered Offset Style */}
            <div className="space-y-0.5 relative z-10">
              {headlineWords.map((word, i) => (
                <div
                  key={word}
                  className={cn(
                    "overflow-hidden leading-none",
                    i === 1 ? "lg:pl-12" : i === 2 ? "lg:pl-24" : "",
                    i > 0 ? "-mt-3 lg:-mt-6" : ""
                  )}
                >
                  <motion.h1
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.2 + (i * 0.15),
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className={cn(
                      "text-[clamp(48px,9vw,110px)] font-bold leading-[0.95] tracking-[-0.04em] uppercase drop-shadow-2xl",
                      i === 1
                        ? "hero-word-accent italic ml-1"
                        : "hero-word-standard"
                    )}
                  >
                    {word}
                  </motion.h1>
                </div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="max-w-xl text-lg md:text-xl text-white/80 font-medium leading-relaxed font-dm-sans"
            >
              Experience the elite standard of performance tracking. Built for those who demand the absolute best from their body and their data.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="flex flex-col sm:flex-row items-center gap-8 pt-4"
            >
              <LiquidButton>
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 inline-block" />
              </LiquidButton>

              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                </span>
                <span className="text-sm font-bold text-white/70 uppercase tracking-widest">
                  10,000+ Active Users
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: HUD Visual & Floating Stats */}
          <div className="lg:col-span-4 relative h-[600px] lg:h-[700px] w-full mt-20 lg:mt-0">

            {/* Animated Progress Ring */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-0 z-10 transition-all duration-700">
              <svg className="w-[320px] h-[320px] lg:w-[450px] lg:h-[450px] -rotate-90 filter drop-shadow-[0_0_30px_rgba(214,255,0,0.15)]">
                {/* Outer glow ring */}
                <circle cx="50%" cy="50%" r="46%" className="fill-transparent" stroke="rgba(214,255,0,0.04)" strokeWidth="16" />
                {/* Background Ring */}
                <circle cx="50%" cy="50%" r="45%" stroke="rgba(255,255,255,0.05)" strokeWidth="2" fill="transparent" />

                {/* HUD Tick Marks */}
                {[...Array(36)].map((_, i) => (
                  <line
                    key={i}
                    x1="50%" y1="4%" x2="50%" y2={i % 3 === 0 ? "8%" : "6%"}
                    stroke={i % 3 === 0 ? "rgba(214,255,0,0.3)" : "rgba(214,255,0,0.1)"}
                    strokeWidth={i % 3 === 0 ? "1.5" : "1"}
                    style={{ transformOrigin: '50% 50%', transform: `rotate(${i * 10}deg)` }}
                  />
                ))}

                {/* Main Progress Ring - Glow Layer */}
                <motion.circle
                  cx="50%" cy="50%" r="45%"
                  stroke="rgba(214,255,0,0.2)" strokeWidth="14" fill="transparent"
                  style={{ filter: 'blur(8px)' }}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 0.87 }}
                  transition={{ duration: 2.5, delay: 0.5, ease: "circOut" }}
                />
                {/* Main Progress Ring - Core */}
                <motion.circle
                  cx="50%" cy="50%" r="45%"
                  stroke="#D6FF00" strokeWidth="5" fill="transparent" strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 0.87 }}
                  transition={{ duration: 2.5, delay: 0.5, ease: "circOut" }}
                />
              </svg>

              {/* Inner Activity Label */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center group">
                <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full -z-10 group-hover:bg-primary/20 transition-all duration-700" />
                <Activity className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse filter drop-shadow-[0_0_15px_rgba(214,255,0,0.6)]" />
                <div className="text-7xl font-bold text-white text-glow-primary tracking-tight">87%</div>
                <div className="premium-label text-primary tracking-[0.4em] mt-1">Intensity</div>
              </div>
            </div>

            {/* Floating Stat Cards */}
            <FloatingStatCard icon="🔥" label="Calories" value="2,400 kcal" delay={1.6} duration={5} className="absolute -top-20 -right-8 lg:-right-20" />
            <FloatingStatCard icon="⚡" label="Streak" value="14 Days" delay={1.8} duration={4.5} className="absolute top-1/2 -left-20 lg:-left-40 -translate-y-1/2" />
            <FloatingStatCard icon="💪" label="Consistency" value="92%" delay={2} duration={6} className="absolute -bottom-32 right-2 lg:right-32" />
          </div>

        </div>

        {/* Faded Section Divider */}
        <div className="faded-hr mt-32 opacity-30" />
      </div>
    </section>
  )
}

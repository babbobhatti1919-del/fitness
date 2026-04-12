'use client'

import { motion } from 'framer-motion'
import { Activity, ArrowUpRight, Brain, ChartSpline, Flame, History, Utensils } from 'lucide-react'
import Link from 'next/link'

const features = [
  {
    title: "AI WORKOUT INSIGHTS",
    description: "Personalized neural recommendations based on your performance and goals.",
    icon: Brain,
    category: "Neural",
    href: "/dashboard/workouts"
  },
  {
    title: "REAL-TIME ANALYTICS",
    description: "Detailed orbital charts and metrics to track your progress over time.",
    icon: ChartSpline,
    category: "Data",
    href: "/dashboard"
  },
  {
    title: "NUTRITION TRACKER",
    description: "Log your daily fuel and track metabolic macros automatically.",
    icon: Utensils,
    category: "Fuel",
    href: "/dashboard"
  },
  {
    title: "ACTIVITY HISTORY",
    description: "Comprehensive immutable log of all your past workouts and activities.",
    icon: History,
    category: "Legacy",
    href: "/dashboard/workouts"
  },
  {
    title: "VITALS MONITORING",
    description: "Monitor heart rate, sleep, and other vital biological metrics.",
    icon: Activity,
    category: "Bio",
    href: "/dashboard"
  },
  {
    title: "CALORIE TRACKER",
    description: "Track energy expenditure during intense workouts and throughout the day.",
    icon: Flame,
    category: "Energy",
    href: "/dashboard"
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as any
    }
  }
}

export function Features() {
  return (
    <section id="features" className="relative py-32 hero-elite-bg" style={{ overflow: 'visible' }}>
      {/* Breathing Orb / Light Bloom */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[160px] rounded-full z-0"
      />

      {/* Decorative Designers UI Lines - Tech Detail Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="100%" y1="0%" x2="0%" y2="100%" stroke="var(--primary)" strokeWidth="0.5" opacity="0.4" />
          <line x1="80%" y1="0%" x2="0%" y2="80%" stroke="var(--primary)" strokeWidth="0.5" opacity="0.2" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header: Massive Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-end">
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="premium-label mb-6 text-primary"
            >
              Performance Ecosystem
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="text-[clamp(48px,8vw,90px)] font-bold leading-tight tracking-tight"
            >
              CORE. POWER. <br />
              <span className="text-primary italic text-glow-primary">SPEED.</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-muted-foreground font-medium max-w-sm ml-auto"
            >
              Powerful tools designed to push your limits with precision-engineered data and insights.
            </motion.p>
          </div>
        </div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {features.map((feature, i) => (
            <Link key={i} href={feature.href} className="block">
              <motion.div
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as any }
                }}
                className="group relative p-10 rounded-3xl border border-border/50 bg-card/40 backdrop-blur-xl transition-all duration-500 hover:border-primary/40 hover:bg-primary/5 hover:shadow-[0_0_40px_rgba(214,255,0,0.08)] cursor-pointer h-full"
              >
                {/* Top row: icon + arrow indicator */}
                <div className="flex justify-between items-start mb-8">
                  <motion.div
                    whileHover={{ rotate: 6, scale: 1.08 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="p-4 rounded-2xl bg-secondary border border-border group-hover:bg-primary/20 group-hover:border-primary/20 transition-colors duration-500"
                  >
                    <feature.icon className="w-8 h-8 text-foreground group-hover:text-primary transition-colors" />
                  </motion.div>

                  {/* Category label → arrow on hover */}
                  <div className="relative flex items-center justify-end">
                    <span className="premium-label opacity-40 group-hover:opacity-0 transition-opacity duration-300 absolute">
                      {feature.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-primary/20 group-hover:border-primary/40">
                      <ArrowUpRight className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  {feature.description}
                </p>

                {/* Bottom "Explore" link hint */}
                <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Explore</span>
                  <div className="flex-1 h-[1px] bg-gradient-to-r from-primary/40 to-transparent" />
                </div>

                {/* Corner Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/15 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full pointer-events-none" />
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Atmospheric Line */}
      <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}

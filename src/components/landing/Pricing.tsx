'use client'

import { motion } from 'framer-motion'
import { Check, ShieldCheck, Zap, Crown } from 'lucide-react'
import { LiquidButton } from '@/components/ui/LiquidButton'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { toast } from 'sonner'

const tiers = [
  {
    name: 'ATHLETE',
    price: '$0',
    description: 'Essential tracking for the disciplined individual.',
    features: ['Workout logging', 'Basic analytics', 'Mobile access', 'Community support'],
    button: 'Start Training',
    icon: Zap,
    highlight: false,
  },
  {
    name: 'PROFESSIONAL',
    price: '$19',
    description: 'Advanced data for those who track every heartbeat.',
    features: ['AI workout insights', 'Advanced progress charts', 'Nutrition tracking', 'Cloud sync'],
    button: 'Scale Up',
    icon: ShieldCheck,
    highlight: true,
    badge: 'Popular'
  },
  {
    name: 'IMMORTAL',
    price: '$49',
    description: 'The ultimate performance suite for the elite 1%.',
    features: ['Personal AI coach', 'Monthly health reports', 'Custom meal plans', 'Priority support'],
    button: 'Rise Above',
    icon: Crown,
    highlight: false,
  },
]

export function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (tierName: string) => {
    try {
      setLoading(tierName);
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isSubscription: true, priceId: 'price_test_placeholder' }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error('Could not initiate checkout. Are you logged in?');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      toast.error('An error occurred during checkout setup.');
    } finally {
      setLoading(null);
    }
  }

  return (
    <section id="pricing" className="relative py-32 overflow-hidden hero-cinematic-bg">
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

      {/* UI Design Accents - Elite Geometry */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50%" cy="50%" r="40%" stroke="var(--primary)" strokeWidth="0.5" fill="none" opacity="0.3" />
          <line x1="0%" y1="40%" x2="100%" y2="60%" stroke="var(--primary)" strokeWidth="0.5" opacity="0.2" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header: Massive Style */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="premium-label mb-6 text-primary"
          >
            Tactical Investment
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="text-[clamp(48px,8vw,90px)] font-bold leading-tight tracking-tight mb-8"
          >
            PEAK. <span className="text-primary italic text-glow-primary">STRATEGY.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg text-muted-foreground font-medium max-w-2xl mx-auto"
          >
            Choose your level of intensity. Transparent pricing built for the next generation of digital fitness.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-stretch">
          {tiers.map((tier, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className={cn(
                "relative p-10 rounded-[32px] border flex flex-col items-center bg-card/40 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2",
                tier.highlight ? "border-primary/40 shadow-[0_0_40px_rgba(232,255,59,0.1)] ring-1 ring-primary/20 scale-105 z-10" : "border-border/50"
              )}
            >
              {tier.badge && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary px-4 py-1.5 rounded-full text-[#080A0F] font-black text-[10px] tracking-widest uppercase">
                  {tier.badge}
                </div>
              )}

              <div className="mb-8 p-4 rounded-2xl bg-secondary border border-border">
                <tier.icon className="w-8 h-8 text-primary" />
              </div>

              <h3 className="premium-label !text-foreground mb-4">{tier.name}</h3>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-bold text-foreground">{tier.price}</span>
                <span className="text-muted-foreground font-bold tracking-widest text-xs uppercase">/ Mo</span>
              </div>

              <p className="text-muted-foreground mb-10 text-center font-medium leading-relaxed h-12">
                {tier.description}
              </p>
              
              <div className="w-full space-y-4 mb-12 flex-grow">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm font-medium">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{feature}</span>
                  </div>
                ))}
              </div>
              
              <LiquidButton 
                variant={tier.highlight ? 'primary' : 'outline'} 
                className="w-full !rounded-2xl"
                onClick={() => handleSubscribe(tier.name)}
                disabled={loading === tier.name}
              >
                {loading === tier.name ? 'Processing...' : tier.button}
              </LiquidButton>

              {/* Decorative Subtle Grid Fade */}
              {tier.highlight && (
                <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none -z-10">
                  <div className="absolute inset-0 bg-primary/5 opacity-50" />
                  <div className="absolute -inset-[100%] animate-[spin_20s_linear_infinite] bg-[conic-gradient(from_0deg,transparent,rgba(232,255,59,0.1),transparent)]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Atmospheric Blur Orbs */}
      <div className="absolute -top-40 -left-64 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -right-64 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'

// Pre-computed deterministic values — no Math.random() to avoid hydration mismatch
const PARTICLES = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 13) % 97),
  top: ((i * 51 + 7) % 93),
  size: ((i * 17 + 5) % 3) + 1,
  duration: 4 + ((i * 11) % 7),
  delay: (i * 23) % 9,
  opacity: 0.1 + ((i * 7) % 3) * 0.08,
  color: i % 5 === 0 ? 'rgba(0,244,185,0.6)' : i % 3 === 0 ? 'rgba(255,220,0,0.5)' : 'rgba(214,255,0,0.65)',
  glow: i % 5 === 0 ? 'rgba(0,244,185,0.15)' : i % 3 === 0 ? 'rgba(255,220,0,0.15)' : 'rgba(214,255,0,0.2)',
}))

export function GlobalBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden>

      {/* ── Deep layered base gradient ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(160deg, #0A0A0A 0%, #111111 40%, #0D1208 70%, #0A0A0A 100%)
          `,
        }}
      />

      {/* ── Animated ambient orbs ── */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'radial-gradient(circle at 30% 50%, rgba(214,255,0,0.1) 0%, transparent 50%)' }}
      />
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.04, 0.09, 0.04] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{ background: 'radial-gradient(circle at 80% 20%, rgba(0,244,185,0.08) 0%, transparent 45%)' }}
      />
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.03, 0.07, 0.03] }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        style={{ background: 'radial-gradient(circle at 10% 85%, rgba(255,200,0,0.06) 0%, transparent 40%)' }}
      />

      {/* ── Sub-pixel grid overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(214,255,0,0.15) 0.5px, transparent 0.5px),
            linear-gradient(90deg, rgba(214,255,0,0.15) 0.5px, transparent 0.5px)
          `,
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)',
        }}
      />

      {/* ── Diagonal light streaks ── */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g-streak-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D6FF00" stopOpacity="0" />
              <stop offset="50%" stopColor="#D6FF00" stopOpacity="1" />
              <stop offset="100%" stopColor="#D6FF00" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="g-streak-b" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00F4B9" stopOpacity="0" />
              <stop offset="50%" stopColor="#00F4B9" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00F4B9" stopOpacity="0" />
            </linearGradient>
            <filter id="f-blur"><feGaussianBlur stdDeviation="1.5" /></filter>
          </defs>
          <line x1="5%" y1="10%" x2="40%" y2="60%" stroke="url(#g-streak-a)" strokeWidth="1" filter="url(#f-blur)" />
          <line x1="60%" y1="5%" x2="95%" y2="55%" stroke="url(#g-streak-a)" strokeWidth="1" filter="url(#f-blur)" />
          <line x1="20%" y1="80%" x2="70%" y2="30%" stroke="url(#g-streak-b)" strokeWidth="1" filter="url(#f-blur)" />
          <line x1="80%" y1="75%" x2="100%" y2="45%" stroke="url(#g-streak-b)" strokeWidth="1" filter="url(#f-blur)" />
        </svg>
      </div>

      {/* ── Floating neon particles ── */}
      <div className="absolute inset-0">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: p.color,
              boxShadow: `0 0 ${p.size * 5}px ${p.size * 2}px ${p.glow}`,
            }}
            animate={{
              y: [0, -(50 + p.size * 12), 0],
              opacity: [0, p.opacity, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* ── Cinematic vignette edges ── */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.6) 75%, rgba(10,10,10,0.95) 100%)`,
        }}
      />

      {/* ── Top neon border line ── */}
      <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,255,0,0.25), transparent)' }} />
      {/* ── Bottom neon border line ── */}
      <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(214,255,0,0.1), transparent)' }} />
    </div>
  )
}

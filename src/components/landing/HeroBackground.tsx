'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

// Pre-compute random values to avoid hydration mismatch
const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: ((i * 37 + 13) % 100),
  top: ((i * 51 + 7) % 100),
  size: ((i * 17 + 5) % 3) + 1,
  duration: 4 + ((i * 11) % 6),
  delay: (i * 23) % 8,
  opacity: 0.15 + ((i * 7) % 3) * 0.1,
}))

const STREAKS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  x1: ((i * 31 + 10) % 80) + 5,
  y1: ((i * 43) % 80) + 5,
  x2: ((i * 31 + 10 + 20) % 100),
  y2: ((i * 43 + 30) % 100),
  duration: 3 + ((i * 17) % 5),
  delay: i * 1.2,
}))

// The animated ECG / heartbeat path for the bottom
function HeartbeatWave() {
  return (
    <div className="absolute bottom-0 left-0 w-full h-40 pointer-events-none overflow-hidden">
      {/* Primary pulse line */}
      <svg
        className="absolute w-full h-full"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="pulse-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D6FF00" stopOpacity="0" />
            <stop offset="40%" stopColor="#D6FF00" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#D6FF00" stopOpacity="0.8" />
            <stop offset="70%" stopColor="#D6FF00" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D6FF00" stopOpacity="0" />
          </linearGradient>
          <filter id="glow-pulse">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {/* Background baseline */}
        <line x1="0" y1="80" x2="1440" y2="80" stroke="rgba(214,255,0,0.06)" strokeWidth="1" />
        {/* ECG wave */}
        <motion.path
          d="M0,80 L280,80 L300,80 L320,40 L335,100 L345,20 L360,110 L375,80 L400,80 L700,80 L720,80 L740,40 L755,100 L765,20 L780,110 L795,80 L820,80 L1100,80 L1120,80 L1140,40 L1155,100 L1165,20 L1180,110 L1195,80 L1220,80 L1440,80"
          fill="none"
          stroke="url(#pulse-grad)"
          strokeWidth="1.5"
          filter="url(#glow-pulse)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "loop", repeatDelay: 1 }}
        />
        {/* Glow duplicate thicker */}
        <motion.path
          d="M0,80 L280,80 L300,80 L320,40 L335,100 L345,20 L360,110 L375,80 L400,80 L700,80 L720,80 L740,40 L755,100 L765,20 L780,110 L795,80 L820,80 L1100,80 L1120,80 L1140,40 L1155,100 L1165,20 L1180,110 L1195,80 L1220,80 L1440,80"
          fill="none"
          stroke="#D6FF00"
          strokeWidth="4"
          strokeOpacity="0.05"
          filter="url(#glow-pulse)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatType: "loop", repeatDelay: 1 }}
        />
      </svg>
      {/* Gradient fade bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-transparent to-transparent" />
    </div>
  )
}

// Ambient glowing orbs with cinematic depth
function AmbientOrbs() {
  return (
    <>
      {/* Primary center bloom */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 38% 55%, rgba(214,255,0,0.12) 0%, transparent 55%)',
        }}
      />
      {/* Top-left teal bloom */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 8% 15%, rgba(0,244,185,0.1) 0%, transparent 40%)',
        }}
      />
      {/* Bottom-right warm bloom */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 92% 85%, rgba(255,200,0,0.08) 0%, transparent 45%)',
        }}
      />
      {/* Subtle mid bloom */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.07, 0.03] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 65% 30%, rgba(214,255,0,0.06) 0%, transparent 50%)',
        }}
      />
    </>
  )
}

// Floating glowing particles
function Particles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.id % 4 === 0
              ? 'rgba(0,244,185,0.6)'
              : p.id % 3 === 0
                ? 'rgba(255,220,0,0.5)'
                : 'rgba(214,255,0,0.7)',
            boxShadow: `0 0 ${p.size * 4}px ${p.size}px ${
              p.id % 4 === 0
                ? 'rgba(0,244,185,0.2)'
                : p.id % 3 === 0
                  ? 'rgba(255,220,0,0.2)'
                  : 'rgba(214,255,0,0.25)'
            }`,
          }}
          animate={{
            y: [0, -60 - p.size * 10, 0],
            opacity: [0, p.opacity, 0],
            scale: [0.5, 1, 0.5],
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
  )
}

// Fitness graph / tracking lines on the right side — HUD style
function FitnessGraphHUD() {
  const points = [
    [0, 70], [10, 60], [20, 75], [30, 45], [40, 55],
    [50, 30], [60, 50], [70, 20], [80, 40], [90, 25], [100, 35],
  ]
  const polyline = points.map(([x, y]) => `${x},${y}`).join(' ')

  return (
    <div className="absolute right-0 top-0 w-1/3 h-full pointer-events-none opacity-[0.07] overflow-hidden">
      <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="graph-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D6FF00" stopOpacity="1" />
            <stop offset="100%" stopColor="#D6FF00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[20, 40, 60, 80].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#D6FF00" strokeWidth="0.2" strokeOpacity="0.5" />
        ))}
        {[25, 50, 75].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="100" stroke="#D6FF00" strokeWidth="0.2" strokeOpacity="0.3" />
        ))}
        {/* Area fill */}
        <polygon
          points={`0,100 ${polyline} 100,100`}
          fill="url(#graph-fill)"
          opacity="0.4"
        />
        {/* Line */}
        <polyline
          points={polyline}
          fill="none"
          stroke="#D6FF00"
          strokeWidth="1"
          strokeOpacity="0.9"
        />
        {/* Data points */}
        {points.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1" fill="#D6FF00" />
        ))}
      </svg>
    </div>
  )
}

// Circular HUD ring on the left side
function CircularHUD() {
  return (
    <div className="absolute left-0 bottom-0 w-[600px] h-[600px] -translate-x-1/3 translate-y-1/3 pointer-events-none opacity-[0.04] overflow-hidden">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full border border-[#D6FF00]"
          style={{ transform: `scale(${0.7 + i * 0.15})` }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360, opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 20 + i * 5, repeat: Infinity, ease: 'linear' }}
        />
      ))}
      {/* Dashed outer ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: '1px dashed rgba(214,255,0,0.5)',
          transform: 'scale(1.05)',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  )
}

// Light streaks / motion blur
function LightStreaks() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.04]">
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="streak-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6FF00" stopOpacity="0" />
            <stop offset="50%" stopColor="#D6FF00" stopOpacity="1" />
            <stop offset="100%" stopColor="#D6FF00" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="streak-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00F4B9" stopOpacity="0" />
            <stop offset="50%" stopColor="#00F4B9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00F4B9" stopOpacity="0" />
          </linearGradient>
          <filter id="blur-streak">
            <feGaussianBlur stdDeviation="1" />
          </filter>
        </defs>
        {STREAKS.map((s) => (
          <line
            key={s.id}
            x1={`${s.x1}%`} y1={`${s.y1}%`}
            x2={`${s.x2}%`} y2={`${s.y2}%`}
            stroke={s.id % 2 === 0 ? "url(#streak-1)" : "url(#streak-2)"}
            strokeWidth="1"
            filter="url(#blur-streak)"
          />
        ))}
      </svg>
    </div>
  )
}

// Vignette edge softener
function Vignette() {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-[2]"
      style={{
        background: `
          radial-gradient(
            ellipse at center,
            transparent 40%,
            rgba(10, 10, 10, 0.5) 70%,
            rgba(10, 10, 10, 0.85) 100%
          )
        `,
      }}
    />
  )
}

// Cinematic top border glow
function TopGlow() {
  return (
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D6FF00]/30 to-transparent pointer-events-none z-[3]" />
  )
}

export function HeroBackground() {
  return (
    <>
      <AmbientOrbs />
      <LightStreaks />
      <CircularHUD />
      <FitnessGraphHUD />
      <Particles />
      <HeartbeatWave />
      <Vignette />
      <TopGlow />
    </>
  )
}

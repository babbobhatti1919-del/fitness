'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { LiquidButton } from '@/components/ui/LiquidButton'
import { Dumbbell, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-[100] transition-all duration-500",
        isScrolled ? "py-3" : "py-5"
      )}
      style={isScrolled ? {
        background: 'rgba(10,10,10,0.9)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderBottom: '1px solid rgba(214,255,0,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 1px 0 rgba(214,255,0,0.05) inset',
      } : {
        background: 'linear-gradient(to bottom, rgba(10,10,10,0.7), transparent)',
      }}
    >
      {/* Top accent line when scrolled */}
      {isScrolled && (
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      )}

      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-bold text-xl tracking-tight group">
          <div
            className="p-2 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-[0_0_20px_rgba(214,255,0,0.4)]"
            style={{ background: 'linear-gradient(135deg, #D6FF00, #AFFE00)', boxShadow: '0 0 15px rgba(214,255,0,0.2)' }}
          >
            <Dumbbell className="w-5 h-5 text-black" />
          </div>
          <span className="text-white font-extrabold tracking-tight group-hover:text-primary transition-colors duration-300">
            FITTRACK <span className="text-primary italic">PRO</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-5 py-2 group"
            >
              <span
                className="text-xs font-bold uppercase tracking-[0.2em] text-white/70 group-hover:text-white transition-colors duration-300"
              >
                {link.label}
              </span>
              {/* Neon underline on hover */}
              <motion.span
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: '70%' }}
                transition={{ duration: 0.3 }}
                style={{ background: 'linear-gradient(90deg, transparent, #D6FF00, transparent)' }}
              />
              {/* Subtle glow dot */}
              <span className="absolute top-1.5 right-3 w-1 h-1 rounded-full bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 blur-[1px]" />
            </Link>
          ))}
        </div>

        {/* Right side: Login + CTA */}
        <div className="flex items-center gap-4">
          {/* Login link — now clearly visible */}
          <Link
            href="/login"
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-[0.15em] text-white/60 hover:text-white transition-all duration-300 group"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <span className="group-hover:text-primary transition-colors">Login</span>
            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </Link>

          {/* Premium CTA Button */}
          <Link href="/register">
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              className="relative px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-[0.2em] text-black overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #D6FF00 0%, #AFFE00 50%, #D6FF00 100%)',
                backgroundSize: '200% 100%',
                boxShadow: '0 0 20px rgba(214,255,0,0.3), 0 0 60px rgba(214,255,0,0.1), inset 0 1px 0 rgba(255,255,255,0.3)',
              }}
            >
              {/* Shimmer */}
              <motion.span
                className="absolute inset-0 rounded-xl"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
                  backgroundSize: '200% 100%',
                }}
              />
              {/* Pulsing outer ring */}
              <motion.span
                className="absolute inset-0 rounded-xl"
                animate={{ opacity: [0, 0.4, 0], scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ border: '1px solid rgba(214,255,0,0.6)' }}
              />
              <span className="relative z-10 flex items-center gap-2">
                Join Elite
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </motion.button>
          </Link>
        </div>
      </div>
    </nav>
  )
}

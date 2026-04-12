'use client'

import { motion } from 'framer-motion'
import { ButtonHTMLAttributes, ReactNode, useState } from 'react'
import { cn } from '@/lib/utils'

interface LiquidButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onContextMenu'> {
  children: ReactNode
  variant?: 'primary' | 'outline' | 'accent'
}

export function LiquidButton({ children, variant = 'primary', className, ...props }: LiquidButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.03 }}
      className={cn(
        "relative px-10 h-14 overflow-hidden rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer",
        variant === 'primary' && "text-black",
        variant === 'accent'  && "text-black",
        variant === 'outline' && "text-white",
        className
      )}
      style={
        variant === 'primary' ? {
          background: 'linear-gradient(135deg, #D6FF00 0%, #AFFE00 50%, #D6FF00 100%)',
          backgroundSize: '200% 100%',
          boxShadow: isHovered
            ? '0 0 40px rgba(214,255,0,0.5), 0 0 80px rgba(214,255,0,0.2), 0 8px 24px rgba(0,0,0,0.4)'
            : '0 0 20px rgba(214,255,0,0.25), 0 4px 16px rgba(0,0,0,0.3)',
        } : variant === 'accent' ? {
          background: 'linear-gradient(135deg, #FF4D2B, #FF7A5C)',
          boxShadow: isHovered
            ? '0 0 40px rgba(255,77,43,0.5), 0 8px 24px rgba(0,0,0,0.4)'
            : '0 0 20px rgba(255,77,43,0.25), 0 4px 16px rgba(0,0,0,0.3)',
        } : {
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(214,255,0,0.3)',
          boxShadow: isHovered
            ? '0 0 30px rgba(214,255,0,0.2), 0 8px 24px rgba(0,0,0,0.4)'
            : '0 0 0 1px rgba(214,255,0,0.1)',
        }
      }
      {...props}
    >
      {/* Shimmer sweep */}
      <motion.span
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ x: isHovered ? ['−100%', '200%'] : '-100%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
          width: '60%',
        }}
      />

      {/* Pulsing ring for primary only */}
      {variant === 'primary' && (
        <motion.span
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{ opacity: [0, 0.5, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          style={{ border: '2px solid rgba(214,255,0,0.4)' }}
        />
      )}

      {/* Label */}
      <span
        className={cn(
          "relative z-10 font-black flex items-center justify-center gap-2",
          variant === 'outline' && (isHovered ? 'text-primary' : 'text-white/80'),
        )}
      >
        {children}
      </span>
    </motion.button>
  )
}

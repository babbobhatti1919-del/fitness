'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Dumbbell, 
  LayoutDashboard, 
  Activity, 
  History, 
  Utensils, 
  Settings, 
  LogOut,
  ChevronRight,
  Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: Activity, label: 'Workouts', href: '/dashboard/workouts' },
  { icon: Utensils, label: 'Nutrition', href: '/dashboard/nutrition' },
  { icon: History, label: 'History', href: '/dashboard/history' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [isHovered, setIsHovered] = useState(false)

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <motion.aside
      initial={{ width: 80 }}
      animate={{ width: isHovered ? 256 : 80 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col h-screen fixed left-0 top-0 z-50 glass-elite border-r border-[rgba(198,255,0,0.05)] shadow-[10px_0_30px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      {/* Top neon accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Logo */}
      <div className="p-5 pb-4 flex items-center h-20">
        <Link href="/" className="flex items-center gap-3 font-bold text-xl tracking-tight group w-full">
          <motion.div
            animate={{ rotate: isHovered ? 180 : 0 }}
            transition={{ duration: 0.5, ease: "backOut" }}
            className="p-2 rounded-xl flex-shrink-0 relative glass-card"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-xl blur-lg animate-pulse" />
            <Dumbbell className="w-5 h-5 text-primary relative z-10" />
          </motion.div>
          
          <AnimatePresence>
            {isHovered && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-white whitespace-nowrap overflow-hidden"
              >
                FITTRACK <span className="text-primary italic">PRO</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Elite badge */}
      <AnimatePresence>
        {isHovered && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mb-4 px-3 py-2 rounded-xl flex items-center gap-2 overflow-hidden"
            style={{ background: 'rgba(198,255,0,0.04)', border: '1px solid rgba(198,255,0,0.08)' }}
          >
            <Zap className="w-3 h-3 text-primary animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/70 whitespace-nowrap">Elite Mode</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-2 mt-2 py-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative group flex items-center h-12 rounded-xl"
            >
              {/* Active Background Glow */}
              <AnimatePresence>
                {isActive && (
                  <motion.div 
                    layoutId="activeNavBg"
                    className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/20"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </AnimatePresence>
              
              <div className="relative flex items-center w-full px-3 h-full z-10">
                {/* Active Left Bar */}
                {isActive && (
                  <motion.div 
                    layoutId="activeNavIndicator"
                    className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary rounded-r-full shadow-[0_0_10px_rgba(198,255,0,0.8)]" 
                  />
                )}
                
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={cn(
                    "flex items-center justify-center w-8 h-8 rounded-lg transition-colors",
                    isActive ? "text-primary drop-shadow-[0_0_8px_rgba(198,255,0,0.5)]" : "text-white/40 group-hover:text-white group-hover:bg-white/5"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                </motion.div>
                
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className={cn(
                        "ml-3 whitespace-nowrap text-sm font-medium transition-colors",
                        isActive ? "text-white drop-shadow-md" : "text-white/40 group-hover:text-white"
                      )}
                    >
                      {item.label}
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isHovered && isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="ml-auto"
                    >
                      <ChevronRight className="w-4 h-4 text-primary opacity-50" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/5 mt-auto bg-black/20">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-white/30 hover:text-red-400 hover:bg-red-500/10 rounded-xl py-6 hover:shadow-[0_0_20px_rgba(255,0,0,0.1)] transition-all h-12 px-3 overflow-hidden"
          onClick={handleSignOut}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence>
            {isHovered && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="whitespace-nowrap"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </motion.aside>
  )
}

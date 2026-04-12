'use client'

import { Bell, Search, Sparkles } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const placeholders = [
  "Search workouts... 🔥",
  "Search calories...",
  "Search insights... 🧠"
]

export function DashboardHeader() {
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header
      className="h-20 sticky top-0 z-30 flex items-center justify-between px-8 glass-elite"
      style={{ borderBottom: '1px solid rgba(198,255,0,0.06)' }}
    >
      {/* Top neon line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />

      {/* AI Search Bar */}
      <div className="relative w-[400px] max-w-full group">
        <div className="absolute inset-0 bg-primary/5 blur-md rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-center bg-[rgba(255,255,255,0.03)] border border-white/5 rounded-xl px-4 py-2 hover:border-primary/30 transition-all focus-within:border-primary/50 focus-within:bg-[rgba(198,255,0,0.02)] focus-within:ring-4 focus-within:ring-primary/10">
          <Sparkles className="w-4 h-4 text-primary mr-3 animate-pulse" />
          <div className="flex-1 relative h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={placeholderIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 text-sm text-white/30 pointer-events-none pt-0.5"
              >
                {placeholders[placeholderIndex]}
              </motion.div>
            </AnimatePresence>
            <input
              type="text"
              className="w-full h-full bg-transparent border-none outline-none text-white text-sm relative z-10"
              style={{ padding: 0 }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Notification bell */}
        <Button
          variant="ghost"
          size="icon"
          className="relative text-white/40 hover:text-primary hover:bg-primary/10 rounded-xl transition-all w-10 h-10"
        >
          <Bell className="w-5 h-5" />
          <span
            className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full border-2 border-[#0A0A0A] animate-pulse"
            style={{ background: '#00E5FF', boxShadow: '0 0 8px rgba(0,229,255,0.8)' }}
          />
        </Button>

        {/* Avatar Dropdown with rotating ring */}
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-1.5 rounded-full border-2 border-dashed border-primary/40 opacity-70 pointer-events-none"
          />
          
          <DropdownMenu>
            <DropdownMenuTrigger 
              className="relative h-11 w-11 rounded-full transition-all hover:scale-105 flex items-center justify-center focus-visible:outline-none border-none bg-transparent cursor-pointer z-10"
            >
              <Avatar className="h-10 w-10 border border-primary/20 bg-black">
                <AvatarImage src="" alt="User" />
                <AvatarFallback
                  className="font-bold text-sm tracking-widest text-[#080A0F]"
                  style={{ background: 'linear-gradient(135deg, #C6FF00, #00E5FF)' }}
                >
                  JD
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-64 mt-4 text-zinc-100 p-2 glass-card"
              align="end"
              sideOffset={8}
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal px-2 py-3">
                  <div className="flex flex-col space-y-1.5">
                    <p className="text-base font-bold leading-none text-white">John Doe</p>
                    <p className="text-xs leading-none text-primary uppercase tracking-widest">john.doe@example.com</p>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-1" />
              <DropdownMenuItem className="focus:bg-white/5 focus:text-white cursor-pointer text-white/70 py-3 rounded-lg mx-1 transition-all">Profile Settings & API</DropdownMenuItem>
              <DropdownMenuItem className="focus:bg-primary/10 focus:text-primary cursor-pointer text-white/70 py-3 rounded-lg mx-1 transition-all">Manage Elite Target</DropdownMenuItem>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-1" />
              <DropdownMenuItem className="focus:bg-red-500/10 focus:text-red-400 cursor-pointer text-red-400/70 py-3 rounded-lg mx-1 transition-all mt-1">Disconnect Interface</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

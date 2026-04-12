'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dumbbell, Loader2, ArrowRight, Mail, Lock, User } from 'lucide-react'
import { toast } from 'sonner'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) {
      toast.error(error.message)
      setIsLoading(false)
    } else {
      toast.success('Successfully registered! Check your email for verification.')
      router.push('/login')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Focal bloom */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,244,185,0.05) 0%, transparent 65%)' }} />

      <div className="relative w-full max-w-md z-10">
        {/* Neon glow accent border */}
        <div className="absolute -inset-px rounded-2xl pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(0,244,185,0.12), transparent, rgba(214,255,0,0.08))', zIndex: -1 }} />

        <div
          className="rounded-2xl p-8"
          style={{
            background: 'rgba(10,10,10,0.85)',
            backdropFilter: 'blur(30px) saturate(160%)',
            border: '1px solid rgba(214,255,0,0.1)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-fit mb-5 p-3 rounded-2xl"
              style={{ background: 'linear-gradient(135deg, #D6FF00, #AFFE00)', boxShadow: '0 0 30px rgba(214,255,0,0.3)' }}>
              <Dumbbell className="w-7 h-7 text-black" />
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-2">Create Account</h1>
            <p className="text-white/40 text-sm">Join FitTrack Pro and start your elite fitness journey.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
              <Input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="pl-10 h-12 w-full rounded-xl text-white placeholder:text-white/25 transition-all focus-visible:ring-1 focus-visible:ring-primary/40"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-10 h-12 w-full rounded-xl text-white placeholder:text-white/25 transition-all focus-visible:ring-1 focus-visible:ring-primary/40"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="pl-10 h-12 w-full rounded-xl text-white placeholder:text-white/25 transition-all focus-visible:ring-1 focus-visible:ring-primary/40"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 rounded-xl font-bold text-black text-sm tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] mt-2"
              disabled={isLoading}
              style={{
                background: isLoading ? 'rgba(214,255,0,0.5)' : 'linear-gradient(135deg, #D6FF00, #AFFE00)',
                boxShadow: '0 0 30px rgba(214,255,0,0.25)',
              }}
            >
              {isLoading ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Creating account...</>
              ) : (
                <span className="flex items-center justify-center gap-2">Sign Up <ArrowRight className="w-4 h-4" /></span>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center space-y-3">
            <p className="text-sm text-white/30">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:underline font-medium">Log in instead</Link>
            </p>
            <Link href="/" className="text-xs text-white/20 hover:text-white/60 transition-colors block">← Back to home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { User, Mail, Shield, Bell, Lock } from 'lucide-react'
import { toast } from 'sonner'

export function ProfileSettings() {
  const [fullName, setFullName] = useState('John Doe')
  const [email, setEmail] = useState('john.doe@example.com')

  const handleUpdate = () => {
    toast.success('Profile updated successfully!')
  }

  return (
    <Card className="border-white/5 bg-card/40 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Profile Settings
        </CardTitle>
        <CardDescription>Manage your personal information and preferences.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <User className="w-3.5 h-3.5" />
              Full Name
            </label>
            <Input 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)}
              className="bg-background/50 border-white/10 h-11"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Mail className="w-3.5 h-3.5" />
              Email Address
            </label>
            <Input 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              disabled
              className="bg-background/50 border-white/10 h-11 opacity-50 cursor-not-allowed"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 space-y-4">
          <h4 className="text-sm font-bold flex items-center gap-2 px-2">
            <Shield className="w-4 h-4 text-primary" />
            Security Preference
          </h4>
          <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="space-y-0.5">
              <p className="text-sm font-bold">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
            </div>
            <Button variant="outline" size="sm" className="h-9 px-4 rounded-xl border-white/10">
              Configure
            </Button>
          </div>
        </div>

        <div className="pt-6 space-y-4">
          <h4 className="text-sm font-bold flex items-center gap-2 px-2 text-destructive">
            <Lock className="w-4 h-4" />
            Account Actions
          </h4>
          <div className="flex items-center justify-between p-4 rounded-2xl bg-destructive/5 border border-destructive/10">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-destructive">Delete Account</p>
              <p className="text-xs text-muted-foreground">Permanently remove all your data and access.</p>
            </div>
            <Button variant="destructive" size="sm" className="h-9 px-4 rounded-xl text-xs font-black">
              ERASE DATA
            </Button>
          </div>
        </div>
        
        <Button onClick={handleUpdate} className="w-full h-11 transition-all duration-300 neon-glow">
          Save All Changes
        </Button>
      </CardContent>
    </Card>
  )
}

import { BMICalculator } from '@/components/dashboard/BMICalculator'
import { ProfileSettings } from '@/components/dashboard/ProfileSettings'
import { Button } from '@/components/ui/button'
import { Settings, Shield, Bell, User } from 'lucide-react'
import { ManageBillingButton } from '@/components/dashboard/ManageBillingButton'

export default function SettingsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 text-gradient">Account Settings</h1>
          <p className="text-muted-foreground text-sm">Configure your personal profile and application preferences.</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="h-10 px-4 rounded-xl text-muted-foreground hover:text-white hover:bg-white/5 transition-all">
            Configuration Guide
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar for Settings if needed */}
        <div className="col-span-full lg:col-span-3 space-y-2">
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 bg-primary/10 text-primary hover:bg-primary/20 rounded-xl">
            <User className="w-4 h-4" />
            Profile & Info
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-white hover:bg-white/5 rounded-xl">
            <Shield className="w-4 h-4" />
            Security & Login
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-white hover:bg-white/5 rounded-xl">
            <Bell className="w-4 h-4" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-white hover:bg-white/5 rounded-xl">
            <Settings className="w-4 h-4" />
            App Preferences
          </Button>
        </div>
        
        <div className="col-span-full lg:col-span-6 space-y-8">
          <ProfileSettings />
          <BMICalculator />
        </div>
        
        <div className="col-span-full lg:col-span-3 space-y-6">
          <div className="p-6 rounded-3xl bg-primary/10 border border-primary/20 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-bold text-lg mb-2">Pro Member</h4>
            <p className="text-xs text-muted-foreground mb-4">Your subscription is active until April 20, 2025.</p>
            <ManageBillingButton />
          </div>
          
          <div className="p-6 rounded-3xl bg-zinc-900 border border-white/5 flex flex-col items-center text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 opacity-50">Support</span>
            <p className="text-sm font-medium mb-6">Need help with your fitness journey or account?</p>
            <Button size="sm" className="w-full h-10 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold tracking-tight">
              Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

import { StatCards } from '@/components/dashboard/StatCards'
import { ActivityChart } from '@/components/dashboard/ActivityChart'
import { NutritionalOverview } from '@/components/dashboard/NutritionalOverview'
import { InteractivePremiumGrid } from '@/components/dashboard/InteractivePremiumGrid'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 text-gradient">Dashboard Overview</h1>
          <p className="text-muted-foreground text-sm">Welcome back, John! Here's what's happening today.</p>
        </div>
        <div className="flex gap-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="h-10 rounded-xl border-white/10 hover:bg-white/5" 
            render={<Link href="/dashboard/history" />}
          >
            View Analytics
          </Button>
          <Button 
            size="sm" 
            className="h-10 rounded-xl neon-glow gap-2" 
            render={<Link href="/dashboard/workouts" />}
          >
            <Plus className="w-4 h-4" />
            Log Activity
          </Button>
        </div>
      </div>

      <StatCards />

      <div className="grid grid-cols-12 gap-8">
        <ActivityChart />
        <NutritionalOverview />
      </div>
      
      <InteractivePremiumGrid />
    </div>
  )
}

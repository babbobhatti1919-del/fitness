import { WorkoutLogForm } from '@/components/dashboard/WorkoutLogForm'
import { WorkoutHistoryTable } from '@/components/dashboard/WorkoutHistoryTable'
import { Button } from '@/components/ui/button'
import { Filter, Search, Trophy } from 'lucide-react'

export default function WorkoutsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 text-gradient">Workouts Manager</h1>
          <p className="text-muted-foreground text-sm">Log your active session or review your past training performance.</p>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="flex-1 md:flex-none">
            <Button variant="outline" className="h-11 rounded-2xl w-full border-white/10 hover:bg-white/5 flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" />
              Filter Results
            </Button>
          </div>
          <div className="flex-1 md:flex-none">
            <Button className="h-11 rounded-2xl w-full flex items-center gap-2 bg-zinc-800 border border-white/5 hover:border-primary/30 text-white font-bold tracking-tight px-6 transition-all duration-300">
              <Trophy className="w-4 h-4 text-primary" />
              Your PRs
            </Button>
          </div>
        </div>
      </div>

      <WorkoutLogForm />
      
      <div className="pt-4">
        <WorkoutHistoryTable />
      </div>
    </div>
  )
}

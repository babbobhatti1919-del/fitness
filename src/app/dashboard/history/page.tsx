import { WorkoutHistoryTable } from '@/components/dashboard/WorkoutHistoryTable'
import { ActivityChart } from '@/components/dashboard/ActivityChart'

export default function HistoryPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 text-gradient">Activity History</h1>
          <p className="text-muted-foreground text-sm">Review your past workouts and long-term progress.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityChart />
        <div className="glass-panel p-6 rounded-3xl flex flex-col items-center justify-center text-center">
            <h3 className="text-lg font-medium text-white mb-2">Consistency Score</h3>
            <div className="text-5xl font-bold text-primary mb-2">92%</div>
            <p className="text-white/40 text-sm">You've hit your goals 28 out of the last 30 days. Keep it up!</p>
        </div>
      </div>

      <div className="pt-4">
        <WorkoutHistoryTable />
      </div>
    </div>
  )
}

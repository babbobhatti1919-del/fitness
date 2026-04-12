'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Calendar, ChevronRight, Activity, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const history = [
  { 
    id: 1, 
    date: 'March 28, 2024', 
    name: 'Chest & Triceps Focus', 
    duration: '1h 15m', 
    exercises: 6, 
    status: 'completed',
    type: 'Strength'
  },
  { 
    id: 2, 
    date: 'March 26, 2024', 
    name: 'Morning HIIT Session', 
    duration: '45m', 
    exercises: 8, 
    status: 'completed',
    type: 'Cardio'
  },
  { 
    id: 3, 
    date: 'March 24, 2024', 
    name: 'Leg Day (Heavy Squats)', 
    duration: '1h 30m', 
    exercises: 5, 
    status: 'completed',
    type: 'Powerlifting'
  },
  { 
    id: 4, 
    date: 'March 22, 2024', 
    name: 'Back & Biceps Recovery', 
    duration: '1h 05m', 
    exercises: 7, 
    status: 'completed',
    type: 'Hypertrophy'
  },
]

export function WorkoutHistoryTable() {
  return (
    <Card className="border-white/5 bg-card/40 backdrop-blur-xl mt-12">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Workout History
            </CardTitle>
            <CardDescription>Review your past training sessions and performance.</CardDescription>
          </div>
          <Badge variant="outline" className="text-xs bg-primary/10 border-primary/20 text-primary">
            Last Month
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {history.map((workout) => (
            <div 
              key={workout.id} 
              className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/[0.08] hover:border-primary/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className="hidden sm:flex flex-col items-center justify-center p-3 rounded-xl bg-primary/10 text-primary border border-primary/10 min-w-[70px]">
                  <span className="text-xs font-bold uppercase tracking-wider">{workout.date.split(' ')[0].substring(0, 3)}</span>
                  <span className="text-xl font-black">{workout.date.split(' ')[1].replace(',', '')}</span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-bold text-zinc-100">{workout.name}</h4>
                    <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">
                      {workout.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground font-medium">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {workout.duration}
                    </span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <Activity className="w-3.5 h-3.5 text-primary" />
                      {workout.exercises} Exercises
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-800/50 border border-white/5 text-xs font-bold text-zinc-300">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Performance High
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <button className="font-bold text-primary hover:underline underline-offset-4 tracking-tight">
            View All Past Sessions →
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, Dumbbell, Play } from 'lucide-react'
import { toast } from 'sonner'

export function WorkoutLogForm() {
  const [exercise, setExercise] = useState('')
  const [sets, setSets] = useState('')
  const [reps, setReps] = useState('')
  const [weight, setWeight] = useState('')
  const [exercises, setExercises] = useState<{name: string, sets: string, reps: string, weight: string}[]>([])

  const addExercise = () => {
    if (!exercise || !sets || !reps || !weight) {
      toast.error('Please fill all fields')
      return
    }
    setExercises([...exercises, { name: exercise, sets, reps, weight }])
    setExercise('')
    setSets('')
    setReps('')
    setWeight('')
  }

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index))
  }

  const saveWorkout = () => {
    if (exercises.length === 0) {
      toast.error('Add at least one exercise')
      return
    }
    toast.success('Workout saved successfully!')
    setExercises([])
  }

  return (
    <div className="grid grid-cols-12 gap-8">
      <Card className="col-span-full lg:col-span-5 border-white/5 bg-card/40 backdrop-blur-xl h-fit">
        <CardHeader>
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" />
            Add Exercise
          </CardTitle>
          <CardDescription>Log a new movement for your session.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Exercise Name</label>
            <Input 
              placeholder="e.g. Bench Press" 
              value={exercise} 
              onChange={(e) => setExercise(e.target.value)}
              className="bg-background/50 border-white/10 h-11"
            />
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Sets</label>
              <Input 
                type="number" 
                placeholder="0" 
                value={sets} 
                onChange={(e) => setSets(e.target.value)}
                className="bg-background/50 border-white/10 h-11 text-center"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Reps</label>
              <Input 
                type="number" 
                placeholder="0" 
                value={reps} 
                onChange={(e) => setReps(e.target.value)}
                className="bg-background/50 border-white/10 h-11 text-center"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Weight (kg)</label>
              <Input 
                type="number" 
                placeholder="0" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)}
                className="bg-background/50 border-white/10 h-11 text-center"
              />
            </div>
          </div>
          
          <Button 
            onClick={addExercise} 
            className="w-full h-11 rounded-xl glass border-primary/20 hover:border-primary/50 text-white mt-4"
          >
            Add to Session
          </Button>
        </CardContent>
      </Card>
      
      <Card className="col-span-full lg:col-span-7 border-white/5 bg-card/40 backdrop-blur-xl flex flex-col min-h-[400px]">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-primary" />
              Current Session
            </CardTitle>
            <CardDescription>{new Date().toDateString()}</CardDescription>
          </div>
          <Button 
            disabled={exercises.length === 0} 
            onClick={saveWorkout}
            variant={exercises.length > 0 ? "default" : "secondary"}
            className={exercises.length > 0 ? "neon-glow" : ""}
          >
            Finish Workout
          </Button>
        </CardHeader>
        <CardContent className="flex-1">
          {exercises.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-20 border-2 border-dashed border-white/5 rounded-2xl">
              <Play className="w-12 h-12 mb-4 opacity-10" />
              <p className="text-sm">No exercises added yet.</p>
              <p className="text-xs">Start by adding your first exercise from the left panel.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {exercises.map((item, i) => (
                <div 
                  key={i} 
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 group hover:border-primary/30 transition-all"
                >
                  <div>
                    <h4 className="font-semibold text-zinc-100">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      {item.sets} sets x {item.reps} reps · {item.weight} kg
                    </p>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeExercise(i)}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

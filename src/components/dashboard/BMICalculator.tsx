'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Scale, Info } from 'lucide-react'

export function BMICalculator() {
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [bmi, setBmi] = useState<number | null>(null)
  const [category, setCategory] = useState('')

  const calculateBMI = () => {
    if (!weight || !height) return
    const h = parseFloat(height) / 100
    const w = parseFloat(weight)
    const result = w / (h * h)
    setBmi(parseFloat(result.toFixed(1)))
    
    if (result < 18.5) setCategory('Underweight')
    else if (result < 25) setCategory('Normal weight')
    else if (result < 30) setCategory('Overweight')
    else setCategory('Obese')
  }

  return (
    <Card className="border-white/5 bg-card/40 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Scale className="w-5 h-5 text-primary" />
          BMI Calculator
        </CardTitle>
        <CardDescription>Calculate your Body Mass Index instantly.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Weight (kg)</label>
            <Input 
              type="number" 
              placeholder="e.g. 75" 
              value={weight} 
              onChange={(e) => setWeight(e.target.value)}
              className="bg-background/50 border-white/10 h-11"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Height (cm)</label>
            <Input 
              type="number" 
              placeholder="e.g. 180" 
              value={height} 
              onChange={(e) => setHeight(e.target.value)}
              className="bg-background/50 border-white/10 h-11"
            />
          </div>
        </div>
        
        <Button onClick={calculateBMI} className="w-full h-11 transition-all duration-300 neon-glow">
          Calculate BMI
        </Button>
        
        {bmi && (
          <div className="pt-6 border-t border-white/5 animate-in slide-in-from-top-2 duration-500">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-muted-foreground">Your Result</span>
              <span className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                category === 'Normal weight' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'
              }`}>
                {category}
              </span>
            </div>
            <div className="text-4xl font-black text-white">{bmi}</div>
            
            <div className="mt-4 flex items-start gap-2 p-3 rounded-xl bg-white/5 border border-white/5">
              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                BMI is a useful measurement for most people over 18. However, it's only an estimate and it doesn't take into account age, ethnicity, gender and body composition.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

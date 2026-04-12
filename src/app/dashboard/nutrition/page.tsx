import { NutritionalOverview } from '@/components/dashboard/NutritionalOverview'

export default function NutritionPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1 text-gradient">Nutrition Tracking</h1>
          <p className="text-muted-foreground text-sm">Monitor your macros and daily food intake to fuel your workouts.</p>
        </div>
      </div>

      <NutritionalOverview />
    </div>
  )
}

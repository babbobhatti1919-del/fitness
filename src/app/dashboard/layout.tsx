import { Sidebar } from '@/components/layout/Sidebar'
import { DashboardHeader } from '@/components/layout/DashboardHeader'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex bg-background text-foreground dark min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-20 flex flex-col min-h-screen relative">
        <DashboardHeader />
        <main className="flex-1 px-8 pt-4 pb-12 relative overflow-y-auto">
          {/* Subtle inner top glow for the content area */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent pointer-events-none" />
          <div className="container mx-auto relative z-10 transition-all duration-700">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

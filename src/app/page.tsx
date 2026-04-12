import { Navbar } from '@/components/landing/Navbar'
import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { Pricing } from '@/components/landing/Pricing'

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />

      <footer className="relative py-14 text-center text-sm text-white/30 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <p className="mb-1 text-white/20">© {new Date().getFullYear()} FitTrack Pro. All rights reserved.</p>
          <p className="text-[10px] uppercase tracking-widest text-primary/40 mb-4">The Elite Fitness Platform</p>
          <div className="flex justify-center gap-8 mt-4">
            <a href="#" className="hover:text-primary transition-colors duration-300 uppercase tracking-widest text-[10px]">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-300 uppercase tracking-widest text-[10px]">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors duration-300 uppercase tracking-widest text-[10px]">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
